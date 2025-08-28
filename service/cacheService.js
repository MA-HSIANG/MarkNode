const NodeCache = require("node-cache");
const cache = new NodeCache({stdTTL: 60 * 5});

class CacheService{
    static set(key,value,ttl){
        return cache.set(key,value,ttl);
    }

    static get(key){
        return cache.get(key);
    }

    static del(key){
        return cache.del(key);
    }

    static has(key){
        return cache.has(key);
    }

    static flush(){
        return cache.flushAll();
    }
}

module.exports = CacheService;
