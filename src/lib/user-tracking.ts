export interface DeviceMetadata {
    deviceId: string;
    userAgent: string;
    screen: string;
    language: string;
    platform: string;
    vendor: string;
    isMobile: boolean;
    timestamp: string;
}

export const getDeviceMetadata = (): DeviceMetadata => {
    if (typeof window === 'undefined') return {} as DeviceMetadata;

    let deviceId = localStorage.getItem('aiviio_device_id');
    if (!deviceId) {
        deviceId = 'dev_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        localStorage.setItem('aiviio_device_id', deviceId);
    }

    return {
        deviceId,
        userAgent: navigator.userAgent,
        screen: `${window.screen.width}x${window.screen.height}`,
        language: navigator.language,
        platform: (navigator as any).platform || 'unknown',
        vendor: navigator.vendor || 'unknown',
        isMobile: /iPhone|iPad|iPod|Android/i.test(navigator.userAgent),
        timestamp: new Date().toISOString(),
    };
};

export const trackCTAClick = async (ctaId: string, additionalMeta?: any) => {
    if (typeof window === 'undefined') return;

    try {
        const metadata = getDeviceMetadata();
        await fetch('/api/tracking/cta', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ctaId,
                deviceId: metadata.deviceId,
                pageUrl: window.location.href,
                metadata: additionalMeta || {}
            }),
        });
    } catch (err) {
        console.warn('CTA Tracking Failed:', err);
    }
};
