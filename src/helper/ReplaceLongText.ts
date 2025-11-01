export const replaceText = (text: string) => {
    let minvalue=20
    if (!text) return "";
    if (text.length <= minvalue) return text;

    const firstPart = text.slice(0, minvalue);
    return firstPart + "...";
};
