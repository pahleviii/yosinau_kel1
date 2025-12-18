import { useState, useRef, useEffect } from "react";

export function useTouchGestures(options = {}) {
  const {
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    onTap,
    onDoubleTap,
    onLongPress,
    threshold = 50, // minimum distance for swipe
    timeout = 500, // timeout for long press
  } = options;

  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [lastTap, setLastTap] = useState(0);
  const longPressTimer = useRef(null);

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
      time: Date.now(),
    });

    // Long press detection
    if (onLongPress) {
      longPressTimer.current = setTimeout(() => {
        onLongPress(e);
      }, timeout);
    }
  };

  const handleTouchMove = (e) => {
    // Cancel long press if finger moves
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const handleTouchEnd = (e) => {
    // Clear long press timer
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    if (!touchStart || !touchEnd) {
      // Single tap detection
      const now = Date.now();
      const timeDiff = now - lastTap;

      if (timeDiff < 300 && timeDiff > 0) {
        // Double tap
        if (onDoubleTap) {
          onDoubleTap(e);
        }
        setLastTap(0);
      } else {
        // Single tap
        if (onTap) {
          onTap(e);
        }
        setLastTap(now);
      }
      return;
    }

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isSwipeX = Math.abs(distanceX) > Math.abs(distanceY);

    if (isSwipeX) {
      // Horizontal swipe
      if (Math.abs(distanceX) > threshold) {
        if (distanceX > 0) {
          // Swipe left
          if (onSwipeLeft) onSwipeLeft(e);
        } else {
          // Swipe right
          if (onSwipeRight) onSwipeRight(e);
        }
      }
    } else {
      // Vertical swipe
      if (Math.abs(distanceY) > threshold) {
        if (distanceY > 0) {
          // Swipe up
          if (onSwipeUp) onSwipeUp(e);
        } else {
          // Swipe down
          if (onSwipeDown) onSwipeDown(e);
        }
      }
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  useEffect(() => {
    return () => {
      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
      }
    };
  }, []);

  return {
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd,
  };
}
