
const token = process.argv[2];

if (!token) {
    console.log('Usage: node scripts/decodeJwt.js <token>');
    process.exit(1);
}

const parts = token.split('.');

if (parts.length !== 3) {
    console.log('Invalid JWT format');
    process.exit(1);
}

const decodeBase64Url = (value) => {
    const base64 = value
        .replace(/-/g, '+')
        .replace(/_/g, '/');

    const padded = base64.padEnd(
        Math.ceil(base64.length / 4) * 4,
        '='
    );

    return Buffer.from(padded, 'base64').toString('utf8');
};

try {
    const header = JSON.parse(decodeBase64Url(parts[0]));
    const payload = JSON.parse(decodeBase64Url(parts[1]));

    console.log('\nJWT Header:');
    console.log(JSON.stringify(header, null, 2));

    console.log('\nJWT Payload:');
    console.log(JSON.stringify(payload, null, 2));

    if (payload.iat) {
        console.log(
            '\nIssued At:',
            new Date(payload.iat * 1000).toLocaleString()
        );
    }

    if (payload.exp) {
        console.log(
            'Expires At:',
            new Date(payload.exp * 1000).toLocaleString()
        );

        console.log(
            'Expired:',
            Date.now() >= payload.exp * 1000 ? 'Yes' : 'No'
        );
    } else {
        console.log('Expiration: Not available');
    }

} catch (error) {
    console.log('Could not decode JWT:', error.message);
    process.exit(1);
}
