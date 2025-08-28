function isTokenExpired(tokenPayload) {
    const now = Math.floor(Date.now() / 1000); // 目前時間（秒）
    return tokenPayload.exp && tokenPayload.exp < now;
}

module.exports = { isTokenExpired }