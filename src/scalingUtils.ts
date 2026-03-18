import { Dimensions, PixelRatio } from 'react-native';

let { width, height } = Dimensions.get('window');


const updateDimensions = () => {
    const dims = Dimensions.get('window');
    width = dims.width;
    height = dims.height;
};

Dimensions.addEventListener('change', updateDimensions);

const guidelineBaseWidth = Number(process.env.SIZE_MATTERS_BASE_WIDTH) || 360;
const guidelineBaseHeight = Number(process.env.SIZE_MATTERS_BASE_HEIGHT) || 780;

export const scale = (size: number): number => {
    const newSize = (width / guidelineBaseWidth) * size;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const verticalScale = (size: number): number => {
    const newSize = (height / guidelineBaseHeight) * size;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const moderateScale = (size: number, factor: number = 0.5): number => {
    const newSize = size + (scale(size) - size) * factor;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const moderateVerticalScale = (size: number, factor: number = 0.5): number => {
    const newSize = size + (verticalScale(size) - size) * factor;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const fontScale = (size: number, factor: number = 0.3): number => {
    const scaled = moderateScale(size, factor);
    // Ensure minimum readability (12px) and maximum size (40px for body text)
    return Math.max(12, Math.min(scaled, size > 24 ? scaled : 40));
};

export const isTablet = (): boolean => {
    const aspectRatio = height / width;
    return width >= 768 && (aspectRatio < 1.6);
};

export const getDeviceType = (): 'phone' | 'tablet' => {
    return isTablet() ? 'tablet' : 'phone';
};

export const s = scale;
export const vs = verticalScale;
export const ms = moderateScale;
export const mvs = moderateVerticalScale;
export const fs = fontScale;