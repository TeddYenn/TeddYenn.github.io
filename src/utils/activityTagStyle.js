// Badge color classes for an experience activity, keyed by its type (Award/Presentation/Program/etc).
export const getActivityTagStyle = (type) => {
    if (type.includes('Award')) return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-transparent dark:text-yellow-400 dark:border-yellow-400/50';
    if (type.includes('Presentation')) return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-transparent dark:text-blue-400 dark:border-blue-400/50';
    if (type.includes('Program')) return 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-transparent dark:text-teal-400 dark:border-teal-400/50';
    return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-transparent dark:text-gray-300 dark:border-gray-500';
};
