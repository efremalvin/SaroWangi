let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  if (supportsDisplayTransitionCache !== undefined) {
    return supportsDisplayTransitionCache;
  }
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransitionCache;
}

export function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

export async function closeTopLayer(dialogEl: HTMLDialogElement | null): Promise<void> {
  if (!dialogEl || !dialogEl.open) return;

  if (!supportsTopLayerExit()) {
    dialogEl.setAttribute("data-closing", "");
    const animations = dialogEl.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialogEl.hasAttribute("data-closing")) return;
    dialogEl.removeAttribute("data-closing");
  }

  dialogEl.close();
}

export function attachDialogFallbacks(dialogEl: HTMLDialogElement): () => void {
  const handleCancel = (event: Event) => {
    if (!supportsTopLayerExit() && event.cancelable) {
      event.preventDefault();
      void closeTopLayer(dialogEl);
    }
  };

  dialogEl.addEventListener("cancel", handleCancel);

  let cleanupLightDismiss: (() => void) | undefined;

  if (
    typeof HTMLDialogElement !== "undefined" &&
    !("closedBy" in HTMLDialogElement.prototype)
  ) {
    const isOutside = (event: PointerEvent) => {
      const rect = dialogEl.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        void closeTopLayer(dialogEl);
      }
      pressedOutside = false;
    };

    dialogEl.addEventListener("pointerdown", handlePointerDown);
    dialogEl.addEventListener("pointerup", handlePointerUp);

    cleanupLightDismiss = () => {
      dialogEl.removeEventListener("pointerdown", handlePointerDown);
      dialogEl.removeEventListener("pointerup", handlePointerUp);
    };
  }

  return () => {
    dialogEl.removeEventListener("cancel", handleCancel);
    cleanupLightDismiss?.();
  };
}
