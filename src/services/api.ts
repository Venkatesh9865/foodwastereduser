/**
 * API Service for Food Detection Backend
 * Communicates with Python Flask backend
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface DetectionResult {
  success: boolean;
  image_path?: string;
  timestamp?: string;
  detections?: Detection[];
  summary?: DetectionSummary;
  error?: string;
}

export interface Detection {
  category: 'vegetables' | 'fruits' | 'breads';
  item: string;
  confidence: number;
  bbox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface DetectionSummary {
  total_items: number;
  categories_found: Record<string, number>;
  has_vegetables: boolean;
  has_fruits: boolean;
  has_breads: boolean;
}

export interface CameraPreview {
  success: boolean;
  image?: string; // base64 encoded image
  error?: string;
}

/**
 * Check if backend API is healthy
 */
export const checkHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    return response.ok;
  } catch (error) {
    console.error('Health check failed:', error);
    return false;
  }
};

/**
 * Capture image from camera
 */
export const captureImage = async (): Promise<{ success: boolean; image_path?: string; error?: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/camera/capture`, {
      method: 'POST',
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Capture failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to capture image',
    };
  }
};

/**
 * Get camera preview (base64 encoded image)
 */
export const getCameraPreview = async (): Promise<CameraPreview> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/camera/preview`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Preview failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get preview',
    };
  }
};

/**
 * Capture image and detect food in one call
 */
export const captureAndDetect = async (): Promise<DetectionResult> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/detect/capture`, {
      method: 'POST',
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Capture and detect failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to capture and detect',
      detections: [],
    };
  }
};

/**
 * Detect food in uploaded image
 */
export const detectUploadedImage = async (file: File): Promise<DetectionResult> => {
  try {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE_URL}/api/detect/upload`, {
      method: 'POST',
      body: formData,
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Upload and detect failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to detect in uploaded image',
      detections: [],
    };
  }
};

/**
 * Detect food in image by path
 */
export const detectImageByPath = async (imagePath: string): Promise<DetectionResult> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/detect/path`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image_path: imagePath }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Detect by path failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to detect image',
      detections: [],
    };
  }
};

/**
 * Get detection history
 */
export const getDetectionHistory = async (): Promise<DetectionResult[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/history`);
    const data = await response.json();
    return data.success ? data.history : [];
  } catch (error) {
    console.error('Get history failed:', error);
    return [];
  }
};

/**
 * Clear detection history
 */
export const clearDetectionHistory = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/history`, {
      method: 'DELETE',
    });
    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error('Clear history failed:', error);
    return false;
  }
};

