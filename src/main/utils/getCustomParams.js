// utils/getCustomParams.js
function getCustomParams() {
    const args = process.argv.slice(2);
    const params = {};
    args.forEach((arg) => {
        const [key, value] = arg.split('=');
        if (key.startsWith('--')) {
            params[key.slice(2)] = value || true; // value will be true if no value is provided
        }
    });
    return params;
}

module.exports = getCustomParams;