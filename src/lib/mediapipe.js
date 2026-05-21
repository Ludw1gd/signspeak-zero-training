import { GestureRecognizer, FilesetResolver, DrawingUtils } from "@mediapipe/tasks-vision";

let gestureRecognizer = null;
let runningMode = "VIDEO";

export async function initMediaPipe() {
  if (gestureRecognizer) return gestureRecognizer;
  try {
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
    );
    gestureRecognizer = await GestureRecognizer.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",
        delegate: "GPU"
      },
      runningMode: runningMode,
      numHands: 2
    });
    console.log("MediaPipe initialized successfully.");
    return gestureRecognizer;
  } catch (error) {
    console.error("Error initializing MediaPipe:", error);
    throw error;
  }
}

export function drawLandmarks(canvasCtx, result, videoElement) {
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasCtx.canvas.width, canvasCtx.canvas.height);
    
    // Draw landmarks
    const drawingUtils = new DrawingUtils(canvasCtx);
    if (result.landmarks) {
        for (const landmarks of result.landmarks) {
            drawingUtils.drawConnectors(
                landmarks,
                GestureRecognizer.HAND_CONNECTIONS,
                {
                    color: "#00f2ff", // Neon Cyan
                    lineWidth: 3
                }
            );
            drawingUtils.drawLandmarks(landmarks, {
                color: "#7000ff", // Neon Purple
                lineWidth: 2,
                radius: 4
            });
        }
    }
    canvasCtx.restore();
}
