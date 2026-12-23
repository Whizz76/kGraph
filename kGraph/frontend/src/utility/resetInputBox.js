export function resetInputBox(keys, setField) {
    setField((prev) => {
        const updated = { ...prev };
        for (let key of keys) {
            if (updated[key]) {
                updated[key] = {
                    ...updated[key],
                    content: ""
                };
            }
        }
        return updated;
    });
}