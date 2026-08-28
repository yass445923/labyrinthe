// Code généré automatiquement. Ne pas modifier.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "niveau1":
            case "niveau1":return tiles.createTilemap(hex`1000100001010101010101010101010101010101010000000000000000000000000100010100010101000101010100010000000101000403010101010101000001010001010101010101000000010101000000010101000000000001000100000001000101010001010101010001000101010101010100010000000100000001000000010101000101010001010101010101000101010001010100010000000100010001010000000001000000010000000100010100010100010001010100010101000101000100000100010000000100000001010001000101000100010101000100010100010000000001000000000001020101010101010101010101010101010101`, img`
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
2 . . . . . . . . . . . . 2 . 2 
2 . 2 2 2 . 2 2 2 2 . 2 . . . 2 
2 . . 2 2 2 2 2 2 2 . . 2 2 . 2 
2 2 2 2 2 2 . . . 2 2 2 . . . 2 
2 2 . . . . . 2 . 2 . . . 2 . 2 
2 2 . 2 2 2 2 2 . 2 . 2 2 2 2 2 
2 2 . 2 . . . 2 . . . 2 . . . 2 
2 2 . 2 2 2 . 2 2 2 2 2 2 2 . 2 
2 2 . 2 2 2 . 2 . . . 2 . 2 . 2 
2 . . . . 2 . . . 2 . . . 2 . 2 
2 . 2 2 . 2 . 2 2 2 . 2 2 2 . 2 
2 . 2 . . 2 . 2 . . . 2 . . . 2 
2 . 2 . 2 2 . 2 . 2 2 2 . 2 . 2 
2 . 2 . . . . 2 . . . . . 2 . 2 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
`, [myTiles.transparency16,sprites.dungeon.collectibleInsignia,myTiles.tile2,myTiles.tile3,myTiles.tile1], TileScale.Sixteen);
            case "niveau2":
            case "niveau2":return tiles.createTilemap(hex`1000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
`, [myTiles.transparency16], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile1":
            case "tile3":return tile3;
        }
        return null;
    })

}
// Code généré automatiquement. Ne pas modifier.
