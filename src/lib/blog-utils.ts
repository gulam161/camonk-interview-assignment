export const formatRelativeTime = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} hours ago`; // Simplified as image shows "hours"
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 604800)} weeks ago`;
    if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`;
    return `${Math.floor(diffInSeconds / 31536000)} years ago`;
};

export const getCategoryIcon = (category: string): string => {
    const cat = category.toUpperCase();
    if (cat.includes('FINANCE')) return 'mdi:finance';
    if (cat.includes('CAREER')) return 'mdi:graduation-cap';
    if (cat.includes('REGULATIONS')) return 'mdi:gavel';
    if (cat.includes('SKILLS')) return 'mdi:account-check';
    if (cat.includes('TECH')) return 'mdi:laptop';
    if (cat.includes('EDUCATION')) return 'mdi:book-open-variant';
    if (cat.includes('LIFESTYLE')) return 'mdi:leaf';
    return 'mdi:tag-outline';
};
