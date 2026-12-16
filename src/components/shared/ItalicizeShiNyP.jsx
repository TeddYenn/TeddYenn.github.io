const ItalicizeShiNyP = ({ text }) => {
    if (!text) return null;
    const parts = text.split(/(ShiNyP)/);
    return (
        <>
            {parts.map((part, i) =>
                part === 'ShiNyP' ? <i key={i} className="italic">{part}</i> : part
            )}
        </>
    );
};

export default ItalicizeShiNyP;
