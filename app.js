
/* ======================== index.js (alt1 base library) ======================== */
(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory((function webpackLoadOptionalExternalModule() { try { return require("sharp"); } catch(e) {} }()), (function webpackLoadOptionalExternalModule() { try { return require("canvas"); } catch(e) {} }()), (function webpackLoadOptionalExternalModule() { try { return require("electron/common"); } catch(e) {} }()));
	else if(typeof define === 'function' && define.amd)
		define(["sharp", "canvas", "electron/common"], factory);
	else if(typeof exports === 'object')
		exports["base"] = factory((function webpackLoadOptionalExternalModule() { try { return require("sharp"); } catch(e) {} }()), (function webpackLoadOptionalExternalModule() { try { return require("canvas"); } catch(e) {} }()), (function webpackLoadOptionalExternalModule() { try { return require("electron/common"); } catch(e) {} }()));
	else
		root["A1lib"] = factory(root["sharp"], root["canvas"], root["electron/common"]);
})(globalThis, (__WEBPACK_EXTERNAL_MODULE_sharp__, __WEBPACK_EXTERNAL_MODULE_canvas__, __WEBPACK_EXTERNAL_MODULE_electron_common__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/base/alt1api.ts"
/*!*****************************!*\
  !*** ./src/base/alt1api.ts ***!
  \*****************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./src/base/declarations.ts"
/*!**********************************!*\
  !*** ./src/base/declarations.ts ***!
  \**********************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ },

/***/ "./src/base/imagedata-extensions.ts"
/*!******************************************!*\
  !*** ./src/base/imagedata-extensions.ts ***!
  \******************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ImageData = void 0;
const a1lib = __importStar(__webpack_require__(/*! ./index */ "./src/base/index.ts"));
const nodeimports = __importStar(__webpack_require__(/*! ./nodepolyfill */ "./src/base/nodepolyfill.ts"));
(function () {
    var globalvar = (typeof self != "undefined" ? self : (typeof __webpack_require__.g != "undefined" ? __webpack_require__.g : null));
    var filltype = typeof globalvar.ImageData == "undefined";
    var fillconstr = filltype;
    if (!filltype) {
        var oldconstr = globalvar.ImageData;
        try {
            let data = new Uint8ClampedArray(4);
            data[0] = 1;
            let a = new globalvar.ImageData(data, 1, 1);
            fillconstr = a.data[0] != 1;
        }
        catch (e) {
            fillconstr = true;
        }
    }
    if (fillconstr) {
        var constr = function ImageDataShim() {
            var i = 0;
            var data = (arguments[i] instanceof Uint8ClampedArray ? arguments[i++] : null);
            var width = arguments[i++];
            var height = arguments[i++];
            if (filltype) {
                if (!data) {
                    data = new Uint8ClampedArray(width * height * 4);
                }
                this.width = width;
                this.height = height;
                this.data = data;
            }
            else if (fillconstr) {
                //WARNING This branch of code does not use the same pixel data backing store
                //(problem with wasm, however all wasm browser have a native constructor (unless asm.js is used))
                var canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                var ctx = canvas.getContext("2d");
                var imageData = ctx.createImageData(width, height);
                if (data) {
                    imageData.data.set(data);
                }
                return imageData;
            }
            // else {
            // 	//oh no...
            // 	//we need this monstrocity in order to call the native constructor with variable number of args
            // 	//when es5 transpile is enable (that strips the spread operator)
            // 	return new (Function.prototype.bind.apply(oldconstr, [null,...arguments]));
            // }
        };
        if (!filltype) {
            constr.prototype = globalvar.ImageData.prototype;
        }
        globalvar.ImageData = constr;
        exports.ImageData = constr;
    }
    else {
        exports.ImageData = globalvar.ImageData;
    }
})();
//Recast into a drawable imagedata class on all platforms, into a normal browser ImageData on browsers or a node-canvas imagedata on nodejs
exports.ImageData.prototype.toDrawableData = function () {
    if (typeof document == "undefined") {
        return nodeimports.imageDataToDrawable(this);
    }
    else {
        return this;
    }
};
exports.ImageData.prototype.putImageData = function (buf, cx, cy) {
    for (var dx = 0; dx < buf.width; dx++) {
        for (var dy = 0; dy < buf.height; dy++) {
            var i1 = (dx + cx) * 4 + (dy + cy) * 4 * this.width;
            var i2 = dx * 4 + dy * 4 * buf.width;
            this.data[i1] = buf.data[i2];
            this.data[i1 + 1] = buf.data[i2 + 1];
            this.data[i1 + 2] = buf.data[i2 + 2];
            this.data[i1 + 3] = buf.data[i2 + 3];
        }
    }
};
exports.ImageData.prototype.pixelOffset = function (x, y) {
    return x * 4 + y * this.width * 4;
};
//creates a hash of a portion of the buffer used to check for changes
exports.ImageData.prototype.getPixelHash = function (rect) {
    if (!rect) {
        rect = new a1lib.Rect(0, 0, this.width, this.height);
    }
    var hash = 0;
    for (var x = rect.x; x < rect.x + rect.width; x++) {
        for (var y = rect.y; y < rect.y + rect.height; y++) {
            var i = x * 4 + y * 4 * this.width;
            hash = (((hash << 5) - hash) + this.data[i]) | 0;
            hash = (((hash << 5) - hash) + this.data[i + 1]) | 0;
            hash = (((hash << 5) - hash) + this.data[i + 2]) | 0;
            hash = (((hash << 5) - hash) + this.data[i + 3]) | 0;
        }
    }
    return hash;
};
exports.ImageData.prototype.clone = function (rect) {
    let res = new exports.ImageData(rect.width, rect.height);
    this.copyTo(res, rect.x, rect.y, rect.width, rect.height, 0, 0);
    return res;
};
exports.ImageData.prototype.show = function (x = 5, y = 5, zoom = 1) {
    if (typeof document == "undefined") {
        console.error("need a document to show an imagedata object");
        return;
    }
    var imgs = document.getElementsByClassName("debugimage");
    while (imgs.length > exports.ImageData.prototype.show.maxImages) {
        imgs[0].remove();
    }
    var el = this.toImage();
    el.classList.add("debugimage");
    el.style.position = "absolute";
    el.style.zIndex = "1000";
    el.style.left = x / zoom + "px";
    el.style.top = y / zoom + "px";
    el.style.background = "purple";
    el.style.cursor = "pointer";
    el.style.imageRendering = "pixelated";
    el.style.outline = "1px solid #0f0";
    el.style.width = (this.width == 1 ? 100 : this.width) * zoom + "px";
    el.style.height = (this.height == 1 ? 100 : this.height) * zoom + "px";
    el.onclick = function () { el.remove(); };
    document.body.appendChild(el);
    return el;
};
exports.ImageData.prototype.show.maxImages = 10;
exports.ImageData.prototype.toImage = function (rect) {
    if (!rect) {
        rect = new a1lib.Rect(0, 0, this.width, this.height);
    }
    if (typeof document != "undefined") {
        var el = document.createElement("canvas");
        el.width = rect.width;
        el.height = rect.height;
    }
    else {
        el = nodeimports.createCanvas(rect.width, rect.height);
    }
    var ctx = el.getContext("2d");
    ctx.putImageData(this.toDrawableData(), -rect.x, -rect.y);
    return el;
};
exports.ImageData.prototype.getPixel = function (x, y) {
    var i = x * 4 + y * 4 * this.width;
    return [this.data[i], this.data[i + 1], this.data[i + 2], this.data[i + 3]];
};
exports.ImageData.prototype.getPixelValueSum = function (x, y) {
    var i = x * 4 + y * 4 * this.width;
    return this.data[i] + this.data[i + 1] + this.data[i + 2];
};
exports.ImageData.prototype.getPixelInt = function (x, y) {
    var i = x * 4 + y * 4 * this.width;
    return (this.data[i + 3] << 24) + (this.data[i + 0] << 16) + (this.data[i + 1] << 8) + (this.data[i + 2] << 0);
};
exports.ImageData.prototype.getColorDifference = function (x, y, r, g, b, a = 255) {
    var i = x * 4 + y * 4 * this.width;
    return Math.abs(this.data[i] - r) + Math.abs(this.data[i + 1] - g) + Math.abs(this.data[i + 2] - b) * a / 255;
};
exports.ImageData.prototype.setPixel = function (x, y, ...color) {
    var r, g, b, a;
    var [r, g, b, a] = (Array.isArray(color[0]) ? color[0] : color);
    var i = x * 4 + y * 4 * this.width;
    this.data[i] = r;
    this.data[i + 1] = g;
    this.data[i + 2] = b;
    this.data[i + 3] = a == undefined ? 255 : a;
};
exports.ImageData.prototype.setPixelInt = function (x, y, color) {
    var i = x * 4 + y * 4 * this.width;
    this.data[i] = (color >> 24) & 0xff;
    this.data[i + 1] = (color >> 16) & 0xff;
    this.data[i + 2] = (color >> 8) & 0xff;
    this.data[i + 3] = (color >> 0) & 0xff;
};
exports.ImageData.prototype.toFileBytes = function (format, quality) {
    if (typeof HTMLCanvasElement != "undefined") {
        return new Promise(d => this.toImage().toBlob(b => {
            var r = new FileReader();
            r.readAsArrayBuffer(b);
            r.onload = () => d(new Uint8Array(r.result));
        }, format, quality));
    }
    else {
        return nodeimports.imageDataToFileBytes(this, format, quality);
    }
};
exports.ImageData.prototype.toPngBase64 = function () {
    if (typeof HTMLCanvasElement != "undefined") {
        var str = this.toImage().toDataURL("image/png");
        return str.slice(str.indexOf(",") + 1);
    }
    else {
        throw new Error("synchronous image conversion not supported in nodejs, try using ImageData.prototype.toFileBytes");
    }
};
exports.ImageData.prototype.pixelCompare = function (buf, x = 0, y = 0, max) {
    return a1lib.ImageDetect.simpleCompare(this, buf, x, y, max);
};
exports.ImageData.prototype.copyTo = function (target, sourcex, sourcey, width, height, targetx, targety) {
    //convince v8 that these are 31bit uints
    const targetwidth = target.width | 0;
    const thiswidth = this.width | 0;
    const copywidth = width | 0;
    const fastwidth = Math.floor(width / 4) * 4;
    const thisdata = new Int32Array(this.data.buffer, this.data.byteOffset, this.data.byteLength / 4);
    const targetdata = new Int32Array(target.data.buffer, target.data.byteOffset, target.data.byteLength / 4);
    for (let cy = 0; cy < height; cy++) {
        let cx = 0;
        let it = (cx + targetx) + (cy + targety) * targetwidth;
        let is = (cx + sourcex) + (cy + sourcey) * thiswidth;
        //copy 4 pixels per iter (xmm)
        for (; cx < fastwidth; cx += 4) {
            targetdata[it] = thisdata[is];
            targetdata[it + 1] = thisdata[is + 1];
            targetdata[it + 2] = thisdata[is + 2];
            targetdata[it + 3] = thisdata[is + 3];
            it += 4;
            is += 4;
        }
        //copy remainder per pixel
        for (; cx < copywidth; cx++) {
            targetdata[it] = thisdata[is];
            it += 1;
            is += 1;
        }
    }
};


/***/ },

/***/ "./src/base/imagedetect.ts"
/*!*********************************!*\
  !*** ./src/base/imagedetect.ts ***!
  \*********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ImageDataSet = exports.webpackImages = exports.asyncMap = exports.coldif = exports.simpleCompareRMSE = exports.simpleCompare = exports.findSubbuffer = exports.findSubimage = exports.clearPngColorspace = exports.isPngBuffer = exports.imageDataFromFileBuffer = exports.imageDataFromBase64 = exports.imageDataFromUrl = void 0;
const imgref_1 = __webpack_require__(/*! ./imgref */ "./src/base/imgref.ts");
const wapper = __importStar(__webpack_require__(/*! ./wrapper */ "./src/base/wrapper.ts"));
const nodeimports = __importStar(__webpack_require__(/*! ./nodepolyfill */ "./src/base/nodepolyfill.ts"));
const _1 = __webpack_require__(/*! . */ "./src/base/index.ts");
/**
* Downloads an image and returns the ImageData.
* Cleans sRGB headers from downloaded png images. Assumes that data url's are already cleaned from sRGB and other headers
* @param url http(s) or data url to the image
*/
async function imageDataFromUrl(url) {
    var hdr = "data:image/png;base64,";
    var isdataurl = url.startsWith(hdr);
    if (typeof Image != "undefined") {
        if (isdataurl) {
            return loadImageDataFromUrl(url);
        }
        else {
            let res = await fetch(url);
            if (!res.ok) {
                throw new Error("failed to load image: " + url);
            }
            let file = new Uint8Array(await res.arrayBuffer());
            return imageDataFromFileBuffer(file);
        }
    }
    else {
        if (isdataurl) {
            return imageDataFromBase64(url.slice(hdr.length));
        }
        throw new Error("loading remote images in nodejs has been disabled, load the raw bytes and use imageDataFromNodeBuffer instead");
    }
}
exports.imageDataFromUrl = imageDataFromUrl;
function loadImageDataFromUrl(url) {
    if (typeof Image == "undefined") {
        throw new Error("Browser environment expected");
    }
    return new Promise((done, fail) => {
        var img = new Image();
        img.crossOrigin = "crossorigin";
        img.onload = function () { done(new imgref_1.ImgRefCtx(img).toData()); };
        img.onerror = fail;
        img.src = url;
    });
}
/**
* Loads an ImageData object from a base64 encoded png image
* Make sure the png image does not have a sRGB chunk or the resulting pixels will differ for different users!!!
* @param data a base64 encoded png image
*/
async function imageDataFromBase64(data) {
    if (typeof Image != "undefined") {
        return imageDataFromUrl("data:image/png;base64," + data);
    }
    else {
        return nodeimports.imageDataFromBase64(data);
    }
}
exports.imageDataFromBase64 = imageDataFromBase64;
/**
 * Loads an ImageData object directly from a png encoded file buffer
 * This method ensures that png color space headers are taken care off
 * @param data The bytes of a png file
 */
async function imageDataFromFileBuffer(data) {
    if (isPngBuffer(data)) {
        clearPngColorspace(data);
    }
    if (typeof Image != "undefined") {
        let blob = new Blob([data], { type: "image/png" });
        let url = URL.createObjectURL(blob);
        let r = await loadImageDataFromUrl(url);
        URL.revokeObjectURL(url);
        return r;
    }
    else {
        return nodeimports.imageDataFromBuffer(data);
    }
}
exports.imageDataFromFileBuffer = imageDataFromFileBuffer;
/**
* Checks if a given byte array is a png file (by checking for ?PNG as first 4 bytes)
* @param bytes Raw bytes of the png file
*/
function isPngBuffer(bytes) {
    return bytes[0] == 137 && bytes[1] == 80 && bytes[2] == 78 && bytes[3] == 71;
}
exports.isPngBuffer = isPngBuffer;
/**
* Resets the colorspace data in the png file.
* This makes sure the browser renders the exact colors in the file instead of filtering it in order to obtain the best real life representation of
* what it looked like on the authors screen. (this feature is often broken and not supported)
* For example a round trip printscreen -> open in browser results in different colors than the original
* @param data Raw bytes of the png file
*/
function clearPngColorspace(data) {
    if (!isPngBuffer(data)) {
        throw new Error("non-png image received");
    }
    var i = 8;
    while (i < data.length) {
        var length = data[i++] * 0x1000000 + data[i++] * 0x10000 + data[i++] * 0x100 + data[i++];
        var ancillary = !!((data[i] >> 5) & 1);
        var chunkname = String.fromCharCode(data[i], data[i + 1], data[i + 2], data[i + 3]);
        var chunkid = chunkname.toLowerCase();
        if (chunkid != "trns" && ancillary) {
            data[i + 0] = "n".charCodeAt(0);
            data[i + 1] = "o".charCodeAt(0);
            data[i + 2] = "P".charCodeAt(0);
            data[i + 3] = "E".charCodeAt(0);
            //calculate new chunk checksum
            //http://www.libpng.org/pub/png/spec/1.2/PNG-CRCAppendix.html
            var end = i + 4 + length;
            var crc = 0xffffffff;
            //should be fast enough like this
            var bitcrc = function (bit) {
                for (var k = 0; k < 8; k++) {
                    if (bit & 1) {
                        bit = 0xedb88320 ^ (bit >>> 1);
                    }
                    else {
                        bit = bit >>> 1;
                    }
                }
                return bit;
            };
            for (var a = i; a < end; a++) {
                if (a >= i + 4) {
                    data[a] = 0;
                }
                var bit = data[a];
                crc = bitcrc((crc ^ bit) & 0xff) ^ (crc >>> 8);
            }
            crc = crc ^ 0xffffffff;
            //new chunk checksum
            data[i + 4 + length + 0] = (crc >> 24) & 0xff;
            data[i + 4 + length + 1] = (crc >> 16) & 0xff;
            data[i + 4 + length + 2] = (crc >> 8) & 0xff;
            data[i + 4 + length + 3] = (crc >> 0) & 0xff;
        }
        if (chunkname == "IEND") {
            break;
        }
        i += 4; //type
        i += length; //data
        i += 4; //crc
    }
}
exports.clearPngColorspace = clearPngColorspace;
/**
* finds the given needle ImageBuffer in the given haystack ImgRef this function uses the best optimized available
* code depending on the type of the haystack. It will use fast c# searching if the haystack is an ImgRefBind, js searching
* is used otherwise.
* the checklist argument is no longer used and should ignored or null/undefined
* The optional sx,sy,sw,sh arguments indicate a bounding rectangle in which to search the needle. The rectangle should be bigger than the needle
* @returns An array of points where the needle is found. The array is empty if none are found
*/
function findSubimage(haystackImgref, needleBuffer, sx = 0, sy = 0, sw = haystackImgref.width, sh = haystackImgref.height) {
    if (!haystackImgref) {
        throw new TypeError();
    }
    if (!needleBuffer) {
        throw new TypeError();
    }
    var max = 30;
    //check if we can do this in alt1
    if (haystackImgref instanceof imgref_1.ImgRefBind && wapper.hasAlt1 && alt1.bindFindSubImg) {
        var needlestr = wapper.encodeImageString(needleBuffer);
        var r = alt1.bindFindSubImg(haystackImgref.handle, needlestr, needleBuffer.width, sx, sy, sw, sh);
        if (!r) {
            throw new wapper.Alt1Error();
        }
        return JSON.parse(r);
    }
    return findSubbuffer(haystackImgref.read(), needleBuffer, sx, sy, sw, sh);
}
exports.findSubimage = findSubimage;
/**
* Uses js to find the given needle ImageBuffer in the given haystack ImageBuffer. It is better to use the alt1.bind- functions in
* combination with a1nxt.findsubimg.
* the optional sx,sy,sw,sh arguments indicate a bounding rectangle in which to search.
* @returns An array of points where the needle is found. The array is empty if none are found
*/
function findSubbuffer(haystack, needle, sx = 0, sy = 0, sw = haystack.width, sh = haystack.height) {
    var r = [];
    var maxdif = 30;
    var maxresults = 50;
    var needlestride = needle.width * 4;
    var heystackstride = haystack.width * 4;
    //built list of non trans pixel to check
    var checkList = [];
    for (var y = 0; y < needle.height; y++) {
        for (var x = 0; x < needle.width; x++) {
            var i = x * 4 + y * needlestride;
            if (needle.data[i + 3] == 255) {
                checkList.push({ x: x, y: y });
            }
            if (checkList.length == 10) {
                break;
            }
        }
        if (checkList.length == 10) {
            break;
        }
    }
    var cw = (sx + sw) - needle.width;
    var ch = (sy + sh) - needle.height;
    var checklength = checkList.length;
    for (var y = sy; y <= ch; y++) {
        outer: for (var x = sx; x <= cw; x++) {
            for (var a = 0; a < checklength; a++) {
                var i1 = (x + checkList[a].x) * 4 + (y + checkList[a].y) * heystackstride;
                var i2 = checkList[a].x * 4 + checkList[a].y * needlestride;
                var d = 0;
                d = d + Math.abs(haystack.data[i1 + 0] - needle.data[i2 + 0]) | 0;
                d = d + Math.abs(haystack.data[i1 + 1] - needle.data[i2 + 1]) | 0;
                d = d + Math.abs(haystack.data[i1 + 2] - needle.data[i2 + 2]) | 0;
                d *= 255 / needle.data[i2 + 3];
                if (d > maxdif) {
                    continue outer;
                }
            }
            if (simpleCompare(haystack, needle, x, y, maxdif) != Infinity) {
                r.push({ x, y });
                if (r.length > maxresults) {
                    return r;
                }
            }
        }
    }
    return r;
}
exports.findSubbuffer = findSubbuffer;
/**
* Compares two images and returns the average color difference per pixel between them
* @param max The max color difference at any point in the image before short circuiting the function and returning Infinity. set to -1 to always continue.
* @returns The average color difference per pixel or Infinity if the difference is more than max at any point in the image
*/
function simpleCompare(bigbuf, checkbuf, x, y, max = 30) {
    if (x < 0 || y < 0) {
        throw new RangeError();
    }
    if (x + checkbuf.width > bigbuf.width || y + checkbuf.height > bigbuf.height) {
        throw new RangeError();
    }
    if (max == -1) {
        max = 255 * 4;
    }
    var dif = 0;
    for (var step = 8; step >= 1; step /= 2) {
        for (var cx = 0; cx < checkbuf.width; cx += step) {
            for (var cy = 0; cy < checkbuf.height; cy += step) {
                var i1 = (x + cx) * 4 + (y + cy) * bigbuf.width * 4;
                var i2 = cx * 4 + cy * checkbuf.width * 4;
                var d = 0;
                d = d + Math.abs(bigbuf.data[i1 + 0] - checkbuf.data[i2 + 0]) | 0;
                d = d + Math.abs(bigbuf.data[i1 + 1] - checkbuf.data[i2 + 1]) | 0;
                d = d + Math.abs(bigbuf.data[i1 + 2] - checkbuf.data[i2 + 2]) | 0;
                d *= checkbuf.data[i2 + 3] / 255;
                if (step == 1) {
                    dif += d;
                }
                if (d > max) {
                    return Infinity;
                }
            }
        }
    }
    return dif / checkbuf.width / checkbuf.height;
}
exports.simpleCompare = simpleCompare;
/**
* Calculates the root mean square error between the two buffers at the given coordinate, this method can be used in situations with significant blur or
* transparency, it does not bail early on non-matching images like simpleCompare does so it can be expected to be much slower when called often.
* @returns The root mean square error beteen the images, high single pixel errors are penalized more than consisten low errors. return of 0 means perfect match.
*/
function simpleCompareRMSE(bigbuf, checkbuf, x, y) {
    if (x < 0 || y < 0) {
        throw new RangeError();
    }
    if (x + checkbuf.width > bigbuf.width || y + checkbuf.height > bigbuf.height) {
        throw new RangeError();
    }
    var dif = 0;
    var numpix = 0;
    for (var cx = 0; cx < checkbuf.width; cx++) {
        for (var cy = 0; cy < checkbuf.height; cy++) {
            var i1 = (x + cx) * 4 + (y + cy) * bigbuf.width * 4;
            var i2 = cx * 4 + cy * checkbuf.width * 4;
            var d = 0;
            d = d + Math.abs(bigbuf.data[i1 + 0] - checkbuf.data[i2 + 0]) | 0;
            d = d + Math.abs(bigbuf.data[i1 + 1] - checkbuf.data[i2 + 1]) | 0;
            d = d + Math.abs(bigbuf.data[i1 + 2] - checkbuf.data[i2 + 2]) | 0;
            var weight = checkbuf.data[i2 + 3] / 255;
            numpix += weight;
            dif += d * d * weight;
        }
    }
    return Math.sqrt(dif / numpix);
}
exports.simpleCompareRMSE = simpleCompareRMSE;
/**
* Returns the difference between two colors (scaled to the alpha of the second color)
*/
function coldif(r1, g1, b1, r2, g2, b2, a2) {
    return (Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2)) * a2 / 255; //only applies alpha for 2nd buffer!
}
exports.coldif = coldif;
/**
 * Turns map of promises into a map that contains the resolved values after loading.
 * @param input
 */
function asyncMap(input) {
    var raw = {};
    var promises = [];
    for (var a in input) {
        if (input.hasOwnProperty(a)) {
            raw[a] = null;
            promises.push(input[a].then(function (a, i) { raw[a] = i; r[a] = i; }.bind(null, a)));
        }
    }
    var r = {};
    var promise = Promise.all(promises).then(() => { r.loaded = true; return r; });
    Object.defineProperty(r, "loaded", { enumerable: false, value: false, writable: true });
    Object.defineProperty(r, "promise", { enumerable: false, value: promise });
    Object.defineProperty(r, "raw", { enumerable: false, value: raw });
    return Object.assign(r, raw);
}
exports.asyncMap = asyncMap;
/**
* Same as asyncMap, but casts the properties to ImageData in typescript
*/
function webpackImages(input) {
    return asyncMap(input);
}
exports.webpackImages = webpackImages;
class ImageDataSet {
    constructor() {
        this.buffers = [];
    }
    matchBest(img, x, y, max) {
        let best = null;
        let bestscore = max;
        for (let a = 0; a < this.buffers.length; a++) {
            let score = img.pixelCompare(this.buffers[a], x, y, bestscore);
            if (isFinite(score) && (bestscore == undefined || score < bestscore)) {
                bestscore = score;
                best = a;
            }
        }
        if (best == null) {
            return null;
        }
        return { index: best, score: bestscore };
    }
    static fromFilmStrip(baseimg, width) {
        if ((baseimg.width % width) != 0) {
            throw new Error("slice size does not fit in base img");
        }
        let r = new ImageDataSet();
        for (let x = 0; x < baseimg.width; x += width) {
            r.buffers.push(baseimg.clone(new _1.Rect(x, 0, width, baseimg.height)));
        }
        return r;
    }
    static fromFilmStripUneven(baseimg, widths) {
        let r = new ImageDataSet();
        let x = 0;
        for (let w of widths) {
            r.buffers.push(baseimg.clone(new _1.Rect(x, 0, w, baseimg.height)));
            x += w;
            if (x > baseimg.width) {
                throw new Error("sampling filmstrip outside bounds");
            }
        }
        if (x != baseimg.width) {
            throw new Error("unconsumed pixels left in film strip imagedata");
        }
        return r;
    }
    static fromAtlas(baseimg, slices) {
        let r = new ImageDataSet();
        for (let slice of slices) {
            r.buffers.push(baseimg.clone(slice));
        }
        return r;
    }
}
exports.ImageDataSet = ImageDataSet;


/***/ },

/***/ "./src/base/imgref.ts"
/*!****************************!*\
  !*** ./src/base/imgref.ts ***!
  \****************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ImgRefData = exports.ImgRefBind = exports.ImgRefCtx = exports.ImgRef = void 0;
const index_1 = __webpack_require__(/*! ./index */ "./src/base/index.ts");
/**
 * Represents an image that might be in different types of memory
 * This is mostly used to represent images still in Alt1 memory that have
 * not been transfered to js yet. Various a1lib api's use this type and
 * choose the most efficient approach based on the memory type
 */
class ImgRef {
    constructor(x, y, w, h) {
        this.t = "none";
        this.x = x;
        this.y = y;
        this.width = w;
        this.height = h;
    }
    read(x = 0, y = 0, w = this.width, h = this.height) {
        throw new Error("This imgref (" + this.t + ") does not support toData");
    }
    findSubimage(needle, sx = 0, sy = 0, w = this.width, h = this.height) {
        return index_1.ImageDetect.findSubimage(this, needle, sx, sy, w, h);
    }
    toData(x = this.x, y = this.y, w = this.width, h = this.height) {
        return this.read(x - this.x, y - this.y, w, h);
    }
    ;
    containsArea(rect) {
        return this.x <= rect.x && this.y <= rect.y && this.x + this.width >= rect.x + rect.width && this.y + this.height >= rect.y + rect.height;
    }
}
exports.ImgRef = ImgRef;
/**
 * Represents an image in js render memory (canvas/image tag)
 */
class ImgRefCtx extends ImgRef {
    constructor(img, x = 0, y = 0) {
        if (img instanceof CanvasRenderingContext2D) {
            super(x, y, img.canvas.width, img.canvas.height);
            this.ctx = img;
        }
        else {
            super(x, y, img.width, img.height);
            if (img instanceof HTMLCanvasElement) {
                this.ctx = img.getContext("2d", { willReadFrequently: true });
            }
            else {
                var cnv = document.createElement("canvas");
                cnv.width = img.width;
                cnv.height = img.height;
                this.ctx = cnv.getContext("2d", { willReadFrequently: true });
                this.ctx.drawImage(img, 0, 0);
            }
        }
        this.t = "ctx";
    }
    read(x = 0, y = 0, w = this.width, h = this.height) {
        return this.ctx.getImageData(x, y, w, h);
    }
}
exports.ImgRefCtx = ImgRefCtx;
/**
 * Represents in image in Alt1 memory, This type of image can be searched for subimages
 * very efficiently and transfering the full image to js can be avoided this way
 */
class ImgRefBind extends ImgRef {
    constructor(handle, x = 0, y = 0, w = 0, h = 0) {
        super(x, y, w, h);
        this.handle = handle;
        this.t = "bind";
    }
    read(x = 0, y = 0, w = this.width, h = this.height) {
        return (0, index_1.transferImageData)(this.handle, x, y, w, h);
    }
}
exports.ImgRefBind = ImgRefBind;
/**
 * Represents an image in js memory
 */
class ImgRefData extends ImgRef {
    constructor(buf, x = 0, y = 0) {
        super(x, y, buf.width, buf.height);
        this.buf = buf;
        this.t = "data";
    }
    read(x = 0, y = 0, w = this.width, h = this.height) {
        if (x == 0 && y == 0 && w == this.width && h == this.height) {
            return this.buf;
        }
        var r = new ImageData(w, h);
        for (var b = y; b < y + h; b++) {
            for (var a = x; a < x + w; a++) {
                var i1 = (a - x) * 4 + (b - y) * w * 4;
                var i2 = a * 4 + b * 4 * this.buf.width;
                r.data[i1] = this.buf.data[i2];
                r.data[i1 + 1] = this.buf.data[i2 + 1];
                r.data[i1 + 2] = this.buf.data[i2 + 2];
                r.data[i1 + 3] = this.buf.data[i2 + 3];
            }
        }
        return r;
    }
}
exports.ImgRefData = ImgRefData;


/***/ },

/***/ "./src/base/index.ts"
/*!***************************!*\
  !*** ./src/base/index.ts ***!
  \***************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.imageDataFromUrl = exports.ImageDataSet = exports.findSubbuffer = exports.simpleCompare = exports.findSubimage = exports.webpackImages = exports.NodePolyfill = exports.ImageData = exports.Rect = exports.PasteInput = exports.ImageDetect = void 0;
__webpack_require__(/*! ./declarations */ "./src/base/declarations.ts");
exports.ImageDetect = __importStar(__webpack_require__(/*! ./imagedetect */ "./src/base/imagedetect.ts"));
exports.PasteInput = __importStar(__webpack_require__(/*! ./pasteinput */ "./src/base/pasteinput.ts"));
var rect_1 = __webpack_require__(/*! ./rect */ "./src/base/rect.ts");
Object.defineProperty(exports, "Rect", ({ enumerable: true, get: function () { return __importDefault(rect_1).default; } }));
var imagedata_extensions_1 = __webpack_require__(/*! ./imagedata-extensions */ "./src/base/imagedata-extensions.ts");
Object.defineProperty(exports, "ImageData", ({ enumerable: true, get: function () { return imagedata_extensions_1.ImageData; } }));
exports.NodePolyfill = __importStar(__webpack_require__(/*! ./nodepolyfill */ "./src/base/nodepolyfill.ts"));
__exportStar(__webpack_require__(/*! ./imgref */ "./src/base/imgref.ts"), exports);
__exportStar(__webpack_require__(/*! ./wrapper */ "./src/base/wrapper.ts"), exports);
var imagedetect_1 = __webpack_require__(/*! ./imagedetect */ "./src/base/imagedetect.ts");
Object.defineProperty(exports, "webpackImages", ({ enumerable: true, get: function () { return imagedetect_1.webpackImages; } }));
Object.defineProperty(exports, "findSubimage", ({ enumerable: true, get: function () { return imagedetect_1.findSubimage; } }));
Object.defineProperty(exports, "simpleCompare", ({ enumerable: true, get: function () { return imagedetect_1.simpleCompare; } }));
Object.defineProperty(exports, "findSubbuffer", ({ enumerable: true, get: function () { return imagedetect_1.findSubbuffer; } }));
Object.defineProperty(exports, "ImageDataSet", ({ enumerable: true, get: function () { return imagedetect_1.ImageDataSet; } }));
Object.defineProperty(exports, "imageDataFromUrl", ({ enumerable: true, get: function () { return imagedetect_1.imageDataFromUrl; } }));


/***/ },

/***/ "./src/base/nodepolyfill.ts"
/*!**********************************!*\
  !*** ./src/base/nodepolyfill.ts ***!
  \**********************************/
(__unused_webpack_module, exports, __webpack_require__) {


//nodejs and electron polyfills for web api's
//commented out type info as that breaks webpack with optional dependencies
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.imageDataFromBuffer = exports.imageDataFromBase64 = exports.imageDataToFileBytes = exports.createCanvas = exports.imageDataToDrawable = exports.requireElectronCommon = exports.requireNodeCanvas = exports.requireSharp = exports.polyfillRequire = void 0;
const index_1 = __webpack_require__(/*! ./index */ "./src/base/index.ts");
const imagedetect_1 = __webpack_require__(/*! ./imagedetect */ "./src/base/imagedetect.ts");
var requirefunction = null;
/**
 * Call this function to let the libs require extra dependencies on nodejs in order
 * to polyfill some browser api's (mostly image compression/decompression)
 * `NodePolifill.polyfillRequire(require);` should solve most cases
 */
function polyfillRequire(requirefn) {
    requirefunction = requirefn;
}
exports.polyfillRequire = polyfillRequire;
function requireSharp() {
    try {
        if (requirefunction) {
            return requirefunction("sharp");
        }
        else {
            return __webpack_require__(/* webpackIgnore: true */ /*! sharp */ "sharp"); // as typeof import("sharp");
        }
    }
    catch (e) { }
    return null;
}
exports.requireSharp = requireSharp;
function requireNodeCanvas() {
    //attempt to require sharp first, after loading canvas the module sharp fails to load
    requireSharp();
    try {
        if (requirefunction) {
            return requirefunction("canvas");
        }
        else {
            return __webpack_require__(/* webpackIgnore: true */ /*! canvas */ "canvas"); // as typeof import("sharp");
        }
    }
    catch (e) { }
    return null;
}
exports.requireNodeCanvas = requireNodeCanvas;
function requireElectronCommon() {
    try {
        if (requirefunction) {
            return requirefunction("electron/common");
        }
        else {
            return __webpack_require__(/* webpackIgnore: true */ /*! electron/common */ "electron/common");
        }
    }
    catch (e) { }
    return null;
}
exports.requireElectronCommon = requireElectronCommon;
function imageDataToDrawable(buf) {
    let nodecnv = requireNodeCanvas();
    if (!nodecnv) {
        throw new Error("couldn't find built-in canvas or the module 'canvas'");
    }
    return new nodecnv.ImageData(buf.data, buf.width, buf.height);
}
exports.imageDataToDrawable = imageDataToDrawable;
function createCanvas(w, h) {
    let nodecnv = requireNodeCanvas();
    if (!nodecnv) {
        throw new Error("couldn't find built-in canvas or the module 'canvas'");
    }
    return nodecnv.createCanvas(w, h);
}
exports.createCanvas = createCanvas;
function flipBGRAtoRGBA(data) {
    for (let i = 0; i < data.length; i += 4) {
        let tmp = data[i + 2];
        data[i + 2] = data[i + 0];
        data[i + 0] = tmp;
    }
}
async function imageDataToFileBytes(buf, format, quality) {
    //use the electron API if we're in electron
    var electronCommon;
    var sharp;
    if (electronCommon = requireElectronCommon()) {
        let nativeImage = electronCommon.nativeImage;
        //need to copy the buffer in order to flip it without destroying the original
        let bufcpy = Buffer.from(buf.data.slice(buf.data.byteOffset, buf.data.byteLength));
        flipBGRAtoRGBA(bufcpy);
        let nativeimg = nativeImage.createFromBitmap(bufcpy, { width: buf.width, height: buf.height });
        return nativeimg.toPNG();
    }
    else if (sharp = requireSharp()) {
        let img = sharp(Buffer.from(buf.data.buffer), { raw: { width: buf.width, height: buf.height, channels: 4 } });
        if (format == "image/png") {
            img.png();
        }
        else if (format == "image/webp") {
            var opts = { quality: 80 };
            if (typeof quality == "number") {
                opts.quality = quality * 100;
            }
            img.webp(opts);
        }
        else {
            throw new Error("unknown image format: " + format);
        }
        return await img.toBuffer({ resolveWithObject: false }).buffer;
    }
    throw new Error("coulnd't find build-in image compression methods or the module 'electron/common' or 'sharp'");
}
exports.imageDataToFileBytes = imageDataToFileBytes;
function imageDataFromBase64(base64) {
    return imageDataFromBuffer(Buffer.from(base64, "base64"));
}
exports.imageDataFromBase64 = imageDataFromBase64;
async function imageDataFromBuffer(buffer) {
    (0, imagedetect_1.clearPngColorspace)(buffer);
    //use the electron API if we're in electron
    var electronCommon;
    var nodecnv;
    if (electronCommon = requireElectronCommon()) {
        let nativeImage = electronCommon.nativeImage;
        let img = nativeImage.createFromBuffer(buffer);
        let pixels = img.toBitmap();
        let size = img.getSize();
        let pixbuf = new Uint8ClampedArray(pixels.buffer, pixels.byteOffset, pixels.byteLength);
        flipBGRAtoRGBA(pixbuf);
        return new index_1.ImageData(pixbuf, size.width, size.height);
    }
    else if (nodecnv = requireNodeCanvas()) {
        return new Promise((done, err) => {
            let img = new nodecnv.Image();
            img.onerror = err;
            img.onload = () => {
                var cnv = nodecnv.createCanvas(img.naturalWidth, img.naturalHeight);
                var ctx = cnv.getContext("2d");
                ctx.drawImage(img, 0, 0);
                var data = ctx.getImageData(0, 0, img.naturalWidth, img.naturalHeight);
                //use our own class
                done(new index_1.ImageData(data.data, data.width, data.height));
            };
            img.src = Buffer.from(buffer.buffer, buffer.byteOffset, buffer.byteLength);
        });
    }
    throw new Error("couldn't find built-in canvas, module 'electron/common' or the module 'canvas'");
}
exports.imageDataFromBuffer = imageDataFromBuffer;


/***/ },

/***/ "./src/base/pasteinput.ts"
/*!********************************!*\
  !*** ./src/base/pasteinput.ts ***!
  \********************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.fileDialog = exports.start = exports.startDragNDrop = exports.triggerPaste = exports.unlisten = exports.listen = exports.lastref = void 0;
const index_1 = __webpack_require__(/*! ./index */ "./src/base/index.ts");
const ImageDetect = __importStar(__webpack_require__(/*! ./imagedetect */ "./src/base/imagedetect.ts"));
var listeners = [];
var started = false;
var dndStarted = false;
var pasting = false;
exports.lastref = null;
function listen(func, errorfunc, dragndrop) {
    listeners.push({ cb: func, error: errorfunc });
    if (!started) {
        start();
    }
    if (dragndrop && !dndStarted) {
        startDragNDrop();
    }
}
exports.listen = listen;
function unlisten(func) {
    let i = listeners.findIndex(c => c.cb == func);
    if (i != -1) {
        listeners.splice(i, 1);
    }
}
exports.unlisten = unlisten;
/**
 * currently used in multiple document situations (iframe), might be removed in the future
 */
function triggerPaste(img) {
    exports.lastref = img;
    for (var a in listeners) {
        listeners[a].cb(exports.lastref);
    }
}
exports.triggerPaste = triggerPaste;
function pasted(img) {
    pasting = false;
    triggerPaste(new index_1.ImgRefCtx(img));
}
function error(error, mes) {
    var _a, _b;
    pasting = false;
    for (var a in listeners) {
        (_b = (_a = listeners[a]).error) === null || _b === void 0 ? void 0 : _b.call(_a, mes, error);
    }
}
function startDragNDrop() {
    var getitem = function (items) {
        var foundimage = "";
        for (var a = 0; a < items.length; a++) {
            var item = items[a];
            var m = item.type.match(/^image\/(\w+)$/);
            if (m) {
                if (m[1] == "png") {
                    return item;
                }
                else {
                    foundimage = m[1];
                }
            }
        }
        if (foundimage) {
            error("notpng", "The image you uploaded is not a .png image. Other image type have compression noise and can't be used for image detection.");
        }
        return null;
    };
    window.addEventListener("dragover", function (e) {
        e.preventDefault();
    });
    window.addEventListener("drop", function (e) {
        if (!e.dataTransfer) {
            return;
        }
        var item = getitem(e.dataTransfer.items);
        e.preventDefault();
        if (!item) {
            return;
        }
        fromFile(item.getAsFile());
    });
}
exports.startDragNDrop = startDragNDrop;
function start() {
    if (started) {
        return;
    }
    started = true;
    //determine if we have a clipboard api
    //try{a=new Event("clipboard"); a="clipboardData" in a;}
    //catch(e){a=false;}
    var ischrome = !!navigator.userAgent.match(/Chrome/) && !navigator.userAgent.match(/Edge/);
    //old method breaks after chrome 41, revert to good old user agent sniffing
    //nvm, internet explorer (edge) decided that it wants to be chrome, however fails at delivering
    //turns out this one is interesting, edge is a hybrid between the paste api's
    var apipasted = function (e) {
        if (!e.clipboardData) {
            return;
        }
        for (var a = 0; a < e.clipboardData.items.length; a++) { //loop all data types
            if (e.clipboardData.items[a].type.indexOf("image") != -1) {
                var file = e.clipboardData.items[a].getAsFile();
                if (file) {
                    var img = new Image();
                    img.src = (window.URL || window.webkitURL).createObjectURL(file);
                    if (img.width > 0) {
                        pasted(img);
                    }
                    else {
                        img.onload = function () { pasted(img); };
                    }
                }
            }
        }
    };
    if (ischrome) {
        document.addEventListener("paste", apipasted);
    }
    else {
        var catcher = document.createElement("div");
        catcher.setAttribute("contenteditable", "");
        catcher.className = "forcehidden"; //retarded ie safety/bug, cant apply styles using js//TODO i don't even know what's going on
        catcher.onpaste = function (e) {
            if (e.clipboardData && e.clipboardData.items) {
                apipasted(e);
                return;
            }
            setTimeout(function () {
                var b = catcher.children[0];
                if (!b || b.tagName != "IMG") {
                    return;
                }
                var img = new Image();
                img.src = b.src;
                var a = img.src.match(/^data:([\w\/]+);/);
                if (img.width > 0) {
                    pasted(img);
                }
                else {
                    img.onload = function () { pasted(img); };
                }
                catcher.innerHTML = "";
            }, 1);
        };
        document.body.appendChild(catcher);
    }
    //detect if ctrl-v is pressed and focus catcher if needed
    document.addEventListener("keydown", function (e) {
        if (e.target.tagName == "INPUT") {
            return;
        }
        if (e.keyCode != "V".charCodeAt(0) || !e.ctrlKey) {
            return;
        }
        pasting = true;
        setTimeout(function () {
            if (pasting) {
                error("noimg", "You pressed Ctrl+V, but no image was pasted by your browser, make sure your clipboard contains an image, and not a link to an image.");
            }
        }, 1000);
        if (catcher) {
            catcher.focus();
        }
    });
}
exports.start = start;
function fileDialog() {
    var fileinput = document.createElement("input");
    fileinput.type = "file";
    fileinput.accept = "image/png";
    fileinput.onchange = function () { if (fileinput.files && fileinput.files[0]) {
        fromFile(fileinput.files[0]);
    } };
    fileinput.click();
    return fileinput;
}
exports.fileDialog = fileDialog;
function fromFile(file) {
    if (!file) {
        return;
    }
    var reader = new FileReader();
    reader.onload = function () {
        var bytearray = new Uint8Array(reader.result);
        if (ImageDetect.isPngBuffer(bytearray)) {
            ImageDetect.clearPngColorspace(bytearray);
        }
        var blob = new Blob([bytearray], { type: "image/png" });
        var img = new Image();
        var bloburl = URL.createObjectURL(blob);
        img.onerror = () => {
            URL.revokeObjectURL(bloburl);
            error("invalidfile", "The file you uploaded could not be opened as an image.");
        };
        img.src = bloburl;
        if (img.width > 0) {
            pasted(img);
            URL.revokeObjectURL(bloburl);
        }
        else {
            img.onload = function () {
                pasted(img);
                URL.revokeObjectURL(bloburl);
            };
        }
    };
    reader.readAsArrayBuffer(file);
}


/***/ },

/***/ "./src/base/rect.ts"
/*!**************************!*\
  !*** ./src/base/rect.ts ***!
  \**************************/
(__unused_webpack_module, exports) {


//util class for rectangle maths
//TODO shit this sucks can we remove it again?
//more of a shorthand to get {x,y,width,height} than a class
//kinda starting to like it again
//TODO remove rant
Object.defineProperty(exports, "__esModule", ({ value: true }));
;
/**
 * Simple rectangle class with some util functions
 */
class Rect {
    constructor(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.width = w;
        this.height = h;
    }
    static fromArgs(...args) {
        if (typeof args[0] == "object") {
            return new Rect(args[0].x, args[0].y, args[0].width, args[0].height);
        }
        else if (typeof args[0] == "number" && args.length >= 4) {
            return new Rect(args[0], args[1], args[2], args[3]);
        }
        else {
            throw new Error("invalid rect args");
        }
    }
    /**
     * Resizes this Rect to include the full size of a given second rectangle
     */
    union(r2) {
        var x = Math.min(this.x, r2.x);
        var y = Math.min(this.y, r2.y);
        this.width = Math.max(this.x + this.width, r2.x + r2.width) - x;
        this.height = Math.max(this.y + this.height, r2.y + r2.height) - y;
        this.x = x;
        this.y = y;
        return this;
    }
    /**
     * Resizes this Rect to include a given point
     */
    includePoint(x, y) {
        this.union(new Rect(x, y, 0, 0));
    }
    /**
     * Grows the rectangle with the given dimensions
     */
    inflate(w, h) {
        this.x -= w;
        this.y -= h;
        this.width += 2 * w;
        this.height += 2 * h;
    }
    /**
     * Resizes this Rect to the area that overlaps a given Rect
     * width and height will be set to 0 if the intersection does not exist
     */
    intersect(r2) {
        if (this.x < r2.x) {
            this.width -= r2.x - this.x;
            this.x = r2.x;
        }
        if (this.y < r2.y) {
            this.height -= r2.y - this.y;
            this.y = r2.y;
        }
        this.width = Math.min(this.x + this.width, r2.x + r2.width) - this.x;
        this.height = Math.min(this.y + this.height, r2.y + r2.height) - this.y;
        if (this.width <= 0 || this.height <= 0) {
            this.width = 0;
            this.height = 0;
        }
    }
    /**
     * Returns wether this Rect has at least one pixel overlap with a given Rect
     */
    overlaps(r2) {
        return this.x < r2.x + r2.width && this.x + this.width > r2.x && this.y < r2.y + r2.height && this.y + this.height > r2.y;
    }
    /**
     * Returns wether a given Rect fits completely inside this Rect
     * @param r2
     */
    contains(r2) {
        return this.x <= r2.x && this.x + this.width >= r2.x + r2.width && this.y <= r2.y && this.y + this.height >= r2.y + r2.height;
    }
    /**
     * Returns wether a given point lies inside this Rect
     */
    containsPoint(x, y) {
        return this.x <= x && this.x + this.width > x && this.y <= y && this.y + this.height > y;
    }
}
exports["default"] = Rect;


/***/ },

/***/ "./src/base/wrapper.ts"
/*!*****************************!*\
  !*** ./src/base/wrapper.ts ***!
  \*****************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.captureStream = exports.captureMultiAsync = exports.captureAsync = exports.ImageStreamReader = exports.once = exports.removeListener = exports.on = exports.addResizeElement = exports.getMousePosition = exports.hasAlt1Version = exports.resetEnvironment = exports.identifyApp = exports.unmixColor = exports.mixColor = exports.encodeImageString = exports.decodeImageString = exports.transferImageData = exports.captureHoldFullRs = exports.captureHoldScreen = exports.captureHold = exports.capture = exports.getdisplaybounds = exports.requireAlt1 = exports.openbrowser = exports.skinName = exports.hasAlt1 = exports.newestversion = exports.Alt1Error = exports.NoAlt1Error = void 0;
const rect_1 = __importDefault(__webpack_require__(/*! ./rect */ "./src/base/rect.ts"));
const imgref_1 = __webpack_require__(/*! ./imgref */ "./src/base/imgref.ts");
const imagedata_extensions_1 = __webpack_require__(/*! ./imagedata-extensions */ "./src/base/imagedata-extensions.ts");
__webpack_require__(/*! ./alt1api */ "./src/base/alt1api.ts");
/**
 * Thrown when a method is called that can not be used outside of Alt1
 */
class NoAlt1Error extends Error {
    constructor() {
        super();
        this.message = "This method can not be ran outside of Alt1";
    }
}
exports.NoAlt1Error = NoAlt1Error;
;
/**
 * Thrown when the Alt1 API returns an invalid result
 * Errors of a different type are throw when internal Alt1 errors occur
 */
class Alt1Error extends Error {
}
exports.Alt1Error = Alt1Error;
/**
 * The latest Alt1 version
 */
exports.newestversion = "1.5.5";
/**
 * Whether the Alt1 API is available
 */
exports.hasAlt1 = (typeof alt1 != "undefined");
/**
 * The name of the Alt1 interface skin. (Always "default" if running in a browser)
 */
exports.skinName = exports.hasAlt1 ? alt1.skinName : "default";
/**
 * Max number of bytes that can be sent by alt1 in one function
 * Not completely sure why this number is different than window.alt1.maxtranfer
 */
var maxtransfer = 4000000;
/**
 * Open a link in the default browser
 * @deprecated use window.open instead
 */
function openbrowser(url) {
    if (exports.hasAlt1) {
        alt1.openBrowser(url);
    }
    else {
        window.open(url, '_blank');
    }
}
exports.openbrowser = openbrowser;
/**
 * Throw if Alt1 API is not available
 */
function requireAlt1() {
    if (!exports.hasAlt1) {
        throw new NoAlt1Error();
    }
}
exports.requireAlt1 = requireAlt1;
/**
 * Returns an object with a rectangle that spans all screens
 */
function getdisplaybounds() {
    if (!exports.hasAlt1) {
        return false;
    }
    return new rect_1.default(alt1.screenX, alt1.screenY, alt1.screenWidth, alt1.screenHeight);
}
exports.getdisplaybounds = getdisplaybounds;
/**
 * gets an imagebuffer with pixel data about the requested region
 */
function capture(...args) {
    //TODO change null return on error into throw instead (x3)
    if (!exports.hasAlt1) {
        throw new NoAlt1Error();
    }
    var rect = rect_1.default.fromArgs(...args);
    if (alt1.capture) {
        return new imagedata_extensions_1.ImageData(alt1.capture(rect.x, rect.y, rect.width, rect.height), rect.width, rect.height);
    }
    var buf = new imagedata_extensions_1.ImageData(rect.width, rect.height);
    if (rect.width * rect.height * 4 <= maxtransfer) {
        var data = alt1.getRegion(rect.x, rect.y, rect.width, rect.height);
        if (!data) {
            return null;
        }
        decodeImageString(data, buf, 0, 0, rect.width, rect.height);
    }
    else {
        //split up the request to to exceed the single transfer limit (for now)
        var x1 = rect.x;
        var ref = alt1.bindRegion(rect.x, rect.y, rect.width, rect.height);
        if (ref <= 0) {
            return null;
        }
        while (x1 < rect.x + rect.width) {
            var x2 = Math.min(rect.x + rect.width, Math.floor(x1 + (maxtransfer / 4 / rect.height)));
            var data = alt1.bindGetRegion(ref, x1, rect.y, x2 - x1, rect.height);
            if (!data) {
                return null;
            }
            decodeImageString(data, buf, x1 - rect.x, 0, x2 - x1, rect.height);
            x1 = x2;
        }
    }
    return buf;
}
exports.capture = capture;
/**
 * Makes alt1 bind an area of the rs client in memory without sending it to the js client
 * returns an imgref object which can be used to get pixel data using the imgreftobuf function
 * currently only one bind can exist per app and the ref in (v) will always be 1
 */
function captureHold(x, y, w, h) {
    x = Math.round(x);
    y = Math.round(y);
    w = Math.round(w);
    h = Math.round(h);
    requireAlt1();
    var r = alt1.bindRegion(x, y, w, h);
    if (r <= 0) {
        throw new Alt1Error("capturehold failed");
    }
    return new imgref_1.ImgRefBind(r, x, y, w, h);
}
exports.captureHold = captureHold;
/**
 * Same as captureHoldRegion, but captures the screen instead of the rs client. it also uses screen coordinates instead and can capture outside of the rs client
 */
function captureHoldScreen(x, y, w, h) {
    x = Math.round(x);
    y = Math.round(y);
    w = Math.round(w);
    h = Math.round(h);
    requireAlt1();
    var r = alt1.bindScreenRegion(x, y, w, h);
    if (r <= 0) {
        return false;
    }
    return new imgref_1.ImgRefBind(r, x, y, w, h);
}
exports.captureHoldScreen = captureHoldScreen;
/**
 * bind the full rs window
 */
function captureHoldFullRs() {
    return captureHold(0, 0, alt1.rsWidth, alt1.rsHeight);
}
exports.captureHoldFullRs = captureHoldFullRs;
/**
 * returns a subregion from a bound image
 * used internally in imgreftobuf if imgref is a bound image
 * @deprecated This should be handled internall by the imgrefbind.toData method
 */
function transferImageData(handle, x, y, w, h) {
    x = Math.round(x);
    y = Math.round(y);
    w = Math.round(w);
    h = Math.round(h);
    requireAlt1();
    if (alt1.bindGetRegionBuffer) {
        return new imagedata_extensions_1.ImageData(alt1.bindGetRegionBuffer(handle, x, y, w, h), w, h);
    }
    var r = new imagedata_extensions_1.ImageData(w, h);
    var x1 = x;
    while (true) { //split up the request to to exceed the single transfer limit (for now)
        var x2 = Math.min(x + w, Math.floor(x1 + (maxtransfer / 4 / h)));
        var a = alt1.bindGetRegion(handle, x1, y, x2 - x1, h);
        if (!a) {
            throw new Alt1Error();
        }
        decodeImageString(a, r, x1 - x, 0, x2 - x1, h);
        x1 = x2;
        if (x1 == x + w) {
            break;
        }
        ;
    }
    return r;
}
exports.transferImageData = transferImageData;
/**
 * decodes a returned string from alt1 to an imagebuffer. You generally never have to do this yourself
 */
function decodeImageString(imagestring, target, x, y, w, h) {
    var bin = atob(imagestring);
    var bytes = target.data;
    w |= 0;
    h |= 0;
    var offset = 4 * x + 4 * y * target.width;
    var target_width = target.width | 0;
    for (var a = 0; a < w; a++) {
        for (var b = 0; b < h; b++) {
            var i1 = (offset + (a * 4 | 0) + (b * target_width * 4 | 0)) | 0;
            var i2 = ((a * 4 | 0) + (b * 4 * w | 0)) | 0;
            bytes[i1 + 0 | 0] = bin.charCodeAt(i2 + 2 | 0); //fix weird red/blue swap in c#
            bytes[i1 + 1 | 0] = bin.charCodeAt(i2 + 1 | 0);
            bytes[i1 + 2 | 0] = bin.charCodeAt(i2 + 0 | 0);
            bytes[i1 + 3 | 0] = bin.charCodeAt(i2 + 3 | 0);
        }
    }
    return target;
}
exports.decodeImageString = decodeImageString;
/**
 * encodes an imagebuffer to a string
 */
function encodeImageString(buf, sx = 0, sy = 0, sw = buf.width, sh = buf.height) {
    var raw = "";
    for (var y = sy; y < sy + sh; y++) {
        for (var x = sx; x < sx + sw; x++) {
            var i = 4 * x + 4 * buf.width * y | 0;
            raw += String.fromCharCode(buf.data[i + 2 | 0]);
            raw += String.fromCharCode(buf.data[i + 1 | 0]);
            raw += String.fromCharCode(buf.data[i + 0 | 0]);
            raw += String.fromCharCode(buf.data[i + 3 | 0]);
        }
    }
    return btoa(raw);
}
exports.encodeImageString = encodeImageString;
/**
 * mixes the given color into a single int. This format is used by alt1
 */
function mixColor(r, g, b, a = 255) {
    return (b << 0) + (g << 8) + (r << 16) + (a << 24);
}
exports.mixColor = mixColor;
function unmixColor(col) {
    var r = (col >> 16) & 0xff;
    var g = (col >> 8) & 0xff;
    var b = (col >> 0) & 0xff;
    return [r, g, b];
}
exports.unmixColor = unmixColor;
function identifyApp(url) {
    if (exports.hasAlt1) {
        alt1.identifyAppUrl(url);
    }
}
exports.identifyApp = identifyApp;
function resetEnvironment() {
    exports.hasAlt1 = (typeof alt1 != "undefined");
    exports.skinName = exports.hasAlt1 ? alt1.skinName : "default";
}
exports.resetEnvironment = resetEnvironment;
function convertAlt1Version(str) {
    var a = str.match(/^(\d+)\.(\d+)\.(\d+)$/);
    if (!a) {
        throw new RangeError("Invalid version string");
    }
    return (+a[1]) * 1000 * 1000 + (+a[2]) * 1000 + (+a[3]) * 1;
}
var cachedVersionInt = -1;
/**
 * checks if alt1 is running and at least the given version. versionstr should be a string with the version eg: 1.3.2
 * @param versionstr
 */
function hasAlt1Version(versionstr) {
    if (!exports.hasAlt1) {
        return false;
    }
    if (cachedVersionInt == -1) {
        cachedVersionInt = alt1.versionint;
    }
    return cachedVersionInt >= convertAlt1Version(versionstr);
}
exports.hasAlt1Version = hasAlt1Version;
/**
 * Gets the current cursor position in the game, returns null if the rs window is not active (alt1.rsActive)
 */
function getMousePosition() {
    var pos = alt1.mousePosition;
    if (pos == -1) {
        return null;
    }
    return { x: pos >>> 16, y: pos & 0xFFFF };
}
exports.getMousePosition = getMousePosition;
/**
 * Registers a given HTML element as a frame border, when this element is dragged by the user the Alt1 frame will resize accordingly
 * Use the direction arguements to make a given direction stick to the mouse. eg. Only set left to true to make the element behave as the left border
 * Or set all to true to move the whole window. Not all combinations are permitted
 */
function addResizeElement(el, left, top, right, bot) {
    if (!exports.hasAlt1 || !alt1.userResize) {
        return;
    }
    el.addEventListener("mousedown", function (e) {
        alt1.userResize(left, top, right, bot);
        e.preventDefault();
    });
}
exports.addResizeElement = addResizeElement;
/**
 * Add an event listener
 */
function on(type, listener) {
    if (!exports.hasAlt1) {
        return;
    }
    if (!alt1.events) {
        alt1.events = {};
    }
    if (!alt1.events[type]) {
        alt1.events[type] = [];
    }
    alt1.events[type].push(listener);
}
exports.on = on;
/**
 * Removes an event listener
 */
function removeListener(type, listener) {
    var elist = exports.hasAlt1 && alt1.events && alt1.events[type];
    if (!elist) {
        return;
    }
    var i = elist.indexOf(listener);
    if (i == -1) {
        return;
    }
    elist.splice(i, 1);
}
exports.removeListener = removeListener;
/**
 * Listens for the event to fire once and then stops listening
 * @param event
 * @param cb
 */
function once(type, listener) {
    var fn = (e) => {
        removeListener(type, fn);
        listener(e);
    };
    on(type, fn);
}
exports.once = once;
;
/**
 * Used to read a set of images from a binary stream returned by the Alt1 API
 */
class ImageStreamReader {
    constructor(reader, ...args) {
        this.framebuffer = null;
        this.pos = 0;
        this.reading = false;
        this.closed = false;
        //paused state
        this.pausedindex = -1;
        this.pausedbuffer = null;
        this.streamreader = reader;
        if (args[0] instanceof imagedata_extensions_1.ImageData) {
            this.setFrameBuffer(args[0]);
        }
        else if (typeof args[0] == "number") {
            this.setFrameBuffer(new imagedata_extensions_1.ImageData(args[0], args[1]));
        }
    }
    /**
     *
     */
    setFrameBuffer(buffer) {
        if (this.reading) {
            throw new Error("can't change framebuffer while reading");
        }
        this.framebuffer = buffer;
    }
    /**
     * Closes the underlying stream and ends reading
     */
    close() {
        this.streamreader.cancel();
    }
    /**
     * Reads a single image from the stream
     */
    async nextImage() {
        if (this.reading) {
            throw new Error("already reading from this stream");
        }
        if (!this.framebuffer) {
            throw new Error("framebuffer not set");
        }
        this.reading = true;
        var synctime = -Date.now();
        var starttime = Date.now();
        var r = false;
        while (!r) {
            if (this.pausedindex != -1 && this.pausedbuffer) {
                r = this.readChunk(this.pausedindex, this.framebuffer.data, this.pausedbuffer);
            }
            else {
                synctime += Date.now();
                var res = await this.streamreader.read();
                synctime -= Date.now();
                if (res.done) {
                    throw new Error("Stream closed while reading");
                }
                var data = res.value;
                r = this.readChunk(0, this.framebuffer.data, data);
            }
        }
        synctime += Date.now();
        //console.log("Decoded async image, " + this.framebuffer.width + "x" + this.framebuffer.height + " time: " + (Date.now() - starttime) + "ms (" + synctime + "ms main thread)");
        this.reading = false;
        return this.framebuffer;
    }
    readChunk(i, framedata, buffer) {
        //very hot code, explicit int32 casting with |0 speeds it up by ~ x2
        i = i | 0;
        var framesize = framedata.length | 0;
        var pos = this.pos;
        var datalen = buffer.length | 0;
        //var data32 = new Float64Array(buffer.buffer);
        //var framedata32 = new Float64Array(framedata.buffer);
        //fix possible buffer misalignment
        //align to 16 for extra loop unrolling
        while (i < datalen) {
            //slow loop, fix alignment and other issues
            while (i < datalen && pos < framesize && (pos % 16 != 0 || !((i + 16 | 0) <= datalen && (pos + 16 | 0) <= framesize))) {
                var rel = pos;
                if (pos % 4 == 0) {
                    rel = rel + 2 | 0;
                }
                if (pos % 4 == 2) {
                    rel = rel - 2 | 0;
                }
                framedata[rel | 0] = buffer[i | 0];
                i = i + 1 | 0;
                pos = pos + 1 | 0;
            }
            //fast unrolled loop for large chunks i wish js had some sort of memcpy
            if (pos % 16 == 0) {
                while ((i + 16 | 0) <= datalen && (pos + 16 | 0) <= framesize) {
                    framedata[pos + 0 | 0] = buffer[i + 2 | 0];
                    framedata[pos + 1 | 0] = buffer[i + 1 | 0];
                    framedata[pos + 2 | 0] = buffer[i + 0 | 0];
                    framedata[pos + 3 | 0] = buffer[i + 3 | 0];
                    framedata[pos + 4 | 0] = buffer[i + 6 | 0];
                    framedata[pos + 5 | 0] = buffer[i + 5 | 0];
                    framedata[pos + 6 | 0] = buffer[i + 4 | 0];
                    framedata[pos + 7 | 0] = buffer[i + 7 | 0];
                    framedata[pos + 8 | 0] = buffer[i + 10 | 0];
                    framedata[pos + 9 | 0] = buffer[i + 9 | 0];
                    framedata[pos + 10 | 0] = buffer[i + 8 | 0];
                    framedata[pos + 11 | 0] = buffer[i + 11 | 0];
                    framedata[pos + 12 | 0] = buffer[i + 14 | 0];
                    framedata[pos + 13 | 0] = buffer[i + 13 | 0];
                    framedata[pos + 14 | 0] = buffer[i + 12 | 0];
                    framedata[pos + 15 | 0] = buffer[i + 15 | 0];
                    //could speed it up another x2 but wouldn't be able to swap r/b swap and possible alignment issues
                    //framedata32[pos / 8 + 0 | 0] = data32[i / 8 + 0 | 0];
                    //framedata32[pos / 8 + 1 | 0] = data32[i / 8 + 1 | 0];
                    //framedata32[pos / 4 + 2 | 0] = data32[i / 4 + 2 | 0];
                    //framedata32[pos / 4 + 3 | 0] = data32[i / 4 + 3 | 0];
                    pos = pos + 16 | 0;
                    i = i + 16 | 0;
                }
            }
            if (pos >= framesize) {
                this.pausedbuffer = null;
                this.pausedindex = -1;
                this.pos = 0;
                if (i != buffer.length - 1) {
                    this.pausedbuffer = buffer;
                    this.pausedindex = i;
                }
                return true;
            }
        }
        this.pos = pos;
        this.pausedbuffer = null;
        this.pausedindex = -1;
        return false;
    }
}
exports.ImageStreamReader = ImageStreamReader;
/**
 * Asynchronously captures a section of the game screen
 */
async function captureAsync(...args) {
    requireAlt1();
    var rect = rect_1.default.fromArgs(...args);
    if (alt1.captureAsync) {
        let img = await alt1.captureAsync(rect.x, rect.y, rect.width, rect.height);
        return new imagedata_extensions_1.ImageData(img, rect.width, rect.height);
    }
    if (!hasAlt1Version("1.4.6")) {
        return capture(rect.x, rect.y, rect.width, rect.height);
    }
    var url = "https://alt1api/pixel/getregion/" + encodeURIComponent(JSON.stringify(Object.assign(Object.assign({}, rect), { format: "raw", quality: 1 })));
    var res = await fetch(url);
    var imgreader = new ImageStreamReader(res.body.getReader(), rect.width, rect.height);
    return imgreader.nextImage();
}
exports.captureAsync = captureAsync;
/**
 * Asynchronously captures multple area's. This method captures the images in the same render frame if possible
 * @param areas
 */
async function captureMultiAsync(areas) {
    requireAlt1();
    var r = {};
    if (alt1.captureMultiAsync) {
        let bufs = await alt1.captureMultiAsync(areas);
        for (let a in areas) {
            if (!bufs[a]) {
                r[a] = null;
            }
            r[a] = new imagedata_extensions_1.ImageData(bufs[a], areas[a].width, areas[a].height);
        }
        return r;
    }
    var capts = [];
    var captids = [];
    for (var id in areas) {
        if (areas[id]) {
            capts.push(areas[id]);
            captids.push(id);
        }
        else {
            r[id] = null;
        }
    }
    if (capts.length == 0) {
        return r;
    }
    if (!hasAlt1Version("1.5.1")) {
        var proms = [];
        for (var a = 0; a < capts.length; a++) {
            proms.push(captureAsync(capts[a]));
        }
        var results = await Promise.all(proms);
        for (var a = 0; a < capts.length; a++) {
            r[captids[a]] = results[a];
        }
    }
    else {
        var res = await fetch("https://alt1api/pixel/getregionmulti/" + encodeURIComponent(JSON.stringify({ areas: capts, format: "raw", quality: 1 })));
        var imgreader = new ImageStreamReader(res.body.getReader());
        for (var a = 0; a < capts.length; a++) {
            var capt = capts[a];
            imgreader.setFrameBuffer(new imagedata_extensions_1.ImageData(capt.width, capt.height));
            r[captids[a]] = await imgreader.nextImage();
        }
    }
    return r;
}
exports.captureMultiAsync = captureMultiAsync;
/**
 * Starts capturing a realtime stream of the game. Make sure you keep reading the stream and close it when you're done or Alt1 WILL crash
 * @param framecb Called whenever a new frame is decoded
 * @param errorcb Called whenever an error occurs, the error is rethrown if not defined
 * @param fps Maximum fps of the stream
 */
function captureStream(x, y, width, height, fps, framecb, errorcb) {
    requireAlt1();
    if (!hasAlt1Version("1.4.6")) {
        throw new Alt1Error("This function is not supported in this version of Alt1");
    }
    var url = "https://alt1api/pixel/streamregion/" + encodeURIComponent(JSON.stringify({ x, y, width, height, fps, format: "raw" }));
    var res = fetch(url).then(async (res) => {
        var reader = new ImageStreamReader(res.body.getReader(), width, height);
        try {
            while (!reader.closed && !state.closed) {
                var img = await reader.nextImage();
                if (!state.closed) {
                    framecb(img);
                    state.framenr++;
                }
            }
        }
        catch (e) {
            if (!state.closed) {
                reader.close();
                if (errorcb) {
                    errorcb(e);
                }
                else {
                    throw e;
                }
            }
        }
        if (!reader.closed && state.closed) {
            reader.close();
        }
    });
    var state = {
        x, y, width, height,
        framenr: 0,
        close: () => { state.closed = true; },
        closed: false,
    };
    return state;
}
exports.captureStream = captureStream;


/***/ },

/***/ "canvas"
/*!*************************!*\
  !*** external "canvas" ***!
  \*************************/
(module) {

if(typeof __WEBPACK_EXTERNAL_MODULE_canvas__ === 'undefined') { var e = new Error("Cannot find module 'canvas'"); e.code = 'MODULE_NOT_FOUND'; throw e; }

module.exports = __WEBPACK_EXTERNAL_MODULE_canvas__;

/***/ },

/***/ "electron/common"
/*!**********************************!*\
  !*** external "electron/common" ***!
  \**********************************/
(module) {

if(typeof __WEBPACK_EXTERNAL_MODULE_electron_common__ === 'undefined') { var e = new Error("Cannot find module 'electron/common'"); e.code = 'MODULE_NOT_FOUND'; throw e; }

module.exports = __WEBPACK_EXTERNAL_MODULE_electron_common__;

/***/ },

/***/ "sharp"
/*!************************!*\
  !*** external "sharp" ***!
  \************************/
(module) {

if(typeof __WEBPACK_EXTERNAL_MODULE_sharp__ === 'undefined') { var e = new Error("Cannot find module 'sharp'"); e.code = 'MODULE_NOT_FOUND'; throw e; }

module.exports = __WEBPACK_EXTERNAL_MODULE_sharp__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./src/base/index.ts");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});
;

/* ======================== index1.js (alt1 ocr library) ======================== */
(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("alt1/base"));
	else if(typeof define === 'function' && define.amd)
		define(["alt1/base"], factory);
	else if(typeof exports === 'object')
		exports["ocr"] = factory(require("alt1/base"));
	else
		root["OCR"] = factory(root["A1lib"]);
})(globalThis, (__WEBPACK_EXTERNAL_MODULE_alt1_base__) => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/ocr/index.ts"
/*!**************************!*\
  !*** ./src/ocr/index.ts ***!
  \**************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.generateFont = exports.loadFontImage = exports.readChar = exports.readSmallCapsBackwards = exports.readLine = exports.getChatColor = exports.getChatColorMono = exports.findReadLine = exports.findChar = exports.decompose3col = exports.decomposeblack = exports.decompose2col = exports.canblend = exports.unblendTrans = exports.unblendKnownBg = exports.unblendBlackBackground = exports.debugFont = exports.debugout = exports.debug = void 0;
const base_1 = __webpack_require__(/*! alt1/base */ "alt1/base");
exports.debug = {
    printcharscores: false,
    trackread: false
};
exports.debugout = {};
/**
 * draws the font definition to a buffer and displays it in the dom for debugging purposes
 * @param font
 */
function debugFont(font) {
    var spacing = font.width + 2;
    var buf = new base_1.ImageData(spacing * font.chars.length, font.height + 1);
    for (var a = 0; a < buf.data.length; a += 4) {
        buf.data[a] = buf.data[a + 1] = buf.data[a + 2] = 0;
        buf.data[a + 3] = 255;
    }
    for (var a = 0; a < font.chars.length; a++) {
        var bx = a * spacing;
        var chr = font.chars[a];
        for (var b = 0; b < chr.pixels.length; b += (font.shadow ? 4 : 3)) {
            buf.setPixel(bx + chr.pixels[b], chr.pixels[b + 1], [chr.pixels[b + 2], chr.pixels[b + 2], chr.pixels[b + 2], 255]);
            if (font.shadow) {
                buf.setPixel(bx + chr.pixels[b], chr.pixels[b + 1], [chr.pixels[b + 3], 0, 0, 255]);
            }
        }
    }
    buf.show();
}
exports.debugFont = debugFont;
function unblendBlackBackground(img, r, g, b) {
    var rimg = new base_1.ImageData(img.width, img.height);
    for (var i = 0; i < img.data.length; i += 4) {
        var col = decomposeblack(img.data[i], img.data[i + 1], img.data[i + 2], r, g, b);
        rimg.data[i + 0] = col[0] * 255;
        rimg.data[i + 1] = rimg.data[i + 0];
        rimg.data[i + 2] = rimg.data[i + 0];
        rimg.data[i + 3] = 255;
    }
    return rimg;
}
exports.unblendBlackBackground = unblendBlackBackground;
/**
 * unblends a imagebuffer into match strength with given color
 * the bgimg argument should contain a second image with pixel occluded by the font visible.
 * @param img
 * @param shadow detect black as second color
 * @param bgimg optional second image to
 */
function unblendKnownBg(img, bgimg, shadow, r, g, b) {
    if (bgimg && (img.width != bgimg.width || img.height != bgimg.height)) {
        throw "bgimg size doesn't match";
    }
    var rimg = new base_1.ImageData(img.width, img.height);
    var totalerror = 0;
    for (var i = 0; i < img.data.length; i += 4) {
        var col = decompose2col(img.data[i], img.data[i + 1], img.data[i + 2], r, g, b, bgimg.data[i + 0], bgimg.data[i + 1], bgimg.data[i + 2]);
        if (shadow) {
            if (col[2] > 0.01) {
                console.log("high error component: " + (col[2] * 100).toFixed(1) + "%");
            }
            totalerror += col[2];
            var m = 1 - col[1] - Math.abs(col[2]); //main color+black=100%-bg-error
            rimg.data[i + 0] = m * 255;
            rimg.data[i + 1] = col[0] / m * 255;
            rimg.data[i + 2] = rimg.data[i + 0];
        }
        else {
            rimg.data[i + 0] = col[0] * 255;
            rimg.data[i + 1] = rimg.data[i + 0];
            rimg.data[i + 2] = rimg.data[i + 0];
        }
        rimg.data[i + 3] = 255;
    }
    return rimg;
}
exports.unblendKnownBg = unblendKnownBg;
/**
 * Unblends a font image that is already conpletely isolated to the raw image used ingame. This is the easiest mode for pixel fonts where alpha is 0 or 255, or for extracted font files.
 * @param img
 * @param r
 * @param g
 * @param b
 * @param shadow whether the font has a black shadow
 */
function unblendTrans(img, shadow, r, g, b) {
    var rimg = new base_1.ImageData(img.width, img.height);
    var pxlum = r + g + b;
    for (var i = 0; i < img.data.length; i += 4) {
        if (shadow) {
            var lum = img.data[i + 0] + img.data[i + 1] + img.data[i + 2];
            rimg.data[i + 0] = img.data[i + 3];
            rimg.data[i + 1] = lum / pxlum * 255;
            rimg.data[i + 2] = rimg.data[i + 0];
        }
        else {
            rimg.data[i + 0] = img.data[i + 3];
            rimg.data[i + 1] = rimg.data[i + 0];
            rimg.data[i + 2] = rimg.data[i + 0];
        }
        rimg.data[i + 3] = 255;
    }
    return rimg;
}
exports.unblendTrans = unblendTrans;
/**
 * Determised wether color [rgb]m can be a result of a blend with color [rgb]1 that is p (0-1) of the mix
 * It returns the number that the second color has to lie outside of the possible color ranges
 * @param rm resulting color
 * @param r1 first color of the mix (the other color is unknown)
 * @param p the portion of the [rgb]1 in the mix (0-1)
 */
function canblend(rm, gm, bm, r1, g1, b1, p) {
    var m = Math.min(50, p / (1 - p));
    var r = rm + (rm - r1) * m;
    var g = gm + (gm - g1) * m;
    var b = bm + (bm - b1) * m;
    return Math.max(0, -r, -g, -b, r - 255, g - 255, b - 255);
}
exports.canblend = canblend;
/**
 * decomposes a color in 2 given component colors and returns the amount of each color present
 * also return a third (noise) component which is the the amount leftover orthagonal from the 2 given colors
 */
function decompose2col(rp, gp, bp, r1, g1, b1, r2, g2, b2) {
    //get the normal of the error (cross-product of both colors)
    var r3 = g1 * b2 - g2 * b1;
    var g3 = b1 * r2 - b2 * r1;
    var b3 = r1 * g2 - r2 * g1;
    //normalize to length 255
    var norm = 255 / Math.sqrt(r3 * r3 + g3 * g3 + b3 * b3);
    r3 *= norm;
    g3 *= norm;
    b3 *= norm;
    return decompose3col(rp, gp, bp, r1, g1, b1, r2, g2, b2, r3, g3, b3);
}
exports.decompose2col = decompose2col;
/**
 * decomposes a pixel in a given color component and black and returns what proportion of the second color it contains
 * this is not as formal as decompose 2/3 and only give a "good enough" number
 */
function decomposeblack(rp, gp, bp, r1, g1, b1) {
    var dr = Math.abs(rp - r1);
    var dg = Math.abs(gp - g1);
    var db = Math.abs(bp - b1);
    var maxdif = Math.max(dr, dg, db);
    return [1 - maxdif / 255];
}
exports.decomposeblack = decomposeblack;
/**
 * decomposes a color in 3 given component colors and returns the amount of each color present
 */
function decompose3col(rp, gp, bp, r1, g1, b1, r2, g2, b2, r3, g3, b3) {
    //P=x*C1+y*C2+z*C3
    //assemble as matrix 
    //M*w=p
    //get inverse of M
    //dirty written out version of cramer's rule
    var A = g2 * b3 - b2 * g3;
    var B = g3 * b1 - b3 * g1;
    var C = g1 * b2 - b1 * g2;
    var D = b2 * r3 - r2 * b3;
    var E = b3 * r1 - r3 * b1;
    var F = b1 * r2 - r1 * b2;
    var G = r2 * g3 - g2 * r3;
    var H = r3 * g1 - g3 * r1;
    var I = r1 * g2 - g1 * r2;
    var det = r1 * A + g1 * D + b1 * G;
    //M^-1*p=w
    var x = (A * rp + D * gp + G * bp) / det;
    var y = (B * rp + E * gp + H * bp) / det;
    var z = (C * rp + F * gp + I * bp) / det;
    return [x, y, z];
}
exports.decompose3col = decompose3col;
/**
 * brute force to the exact position of the text
 */
function findChar(buffer, font, col, x, y, w, h) {
    if (x < 0) {
        return null;
    }
    if (y - font.basey < 0) {
        return null;
    }
    if (x + w + font.width > buffer.width) {
        return null;
    }
    if (y + h - font.basey + font.height > buffer.height) {
        return null;
    }
    var best = 1000; //TODO finetune score constants
    var bestchar = null;
    for (var cx = x; cx < x + w; cx++) {
        for (var cy = y; cy < y + h; cy++) {
            var chr = readChar(buffer, font, col, cx, cy, false, false);
            if (chr != null && chr.sizescore < best) {
                best = chr.sizescore;
                bestchar = chr;
            }
        }
    }
    return bestchar;
}
exports.findChar = findChar;
/**
 * reads text with unknown exact coord or color. The given coord should be inside the text
 * color selection not implemented yet
 */
function findReadLine(buffer, font, cols, x, y, w = -1, h = -1) {
    if (w == -1) {
        w = font.width + font.spacewidth;
        x -= Math.ceil(w / 2);
    }
    if (h == -1) {
        h = 7;
        y -= 1;
    }
    var chr = null;
    if (cols.length > 1) {
        //TODO use getChatColor() instead for non-mono?
        var sorted = getChatColorMono(buffer, new base_1.Rect(x, y - font.basey, w, h), cols);
        //loop until we have a match (max 2 cols)
        for (var a = 0; a < 2 && a < sorted.length && chr == null; a++) {
            chr = findChar(buffer, font, sorted[a].col, x, y, w, h);
        }
    }
    else {
        chr = findChar(buffer, font, cols[0], x, y, w, h);
    }
    if (chr == null) {
        return { debugArea: { x, y, w, h }, text: "", fragments: [] };
    }
    return readLine(buffer, font, cols, chr.x, chr.y, true, true);
}
exports.findReadLine = findReadLine;
function getChatColorMono(buf, rect, colors) {
    var colormap = colors.map(c => ({ col: c, score: 0 }));
    if (rect.x < 0 || rect.y < 0 || rect.x + rect.width > buf.width || rect.y + rect.height > buf.height) {
        return colormap;
    }
    var data = buf.data;
    var maxd = 50;
    for (var colobj of colormap) {
        var score = 0;
        var col = colobj.col;
        for (var y = rect.y; y < rect.y + rect.height; y++) {
            for (var x = rect.x; x < rect.x + rect.width; x++) {
                var i = x * 4 + y * 4 * buf.width;
                var d = Math.abs(data[i] - col[0]) + Math.abs(data[i + 1] - col[1]) + Math.abs(data[i + 2] - col[2]);
                if (d < maxd) {
                    score += maxd - d;
                }
            }
        }
        colobj.score = score;
    }
    return colormap.sort((a, b) => b.score - a.score);
}
exports.getChatColorMono = getChatColorMono;
function unblend(r, g, b, R, G, B) {
    var m = Math.sqrt(r * r + g * g + b * b);
    var n = Math.sqrt(R * R + G * G + B * B);
    var x = (r * R + g * G + b * B) / n;
    var y = Math.sqrt(Math.max(0, m * m - x * x));
    var r1 = Math.max(0, (63.75 - y) * 4);
    var r2 = x / n * 255;
    if (r2 > 255) //brighter than refcol
     {
        r1 = Math.max(0, r1 - r2 + 255);
        r2 = 255;
    }
    return [r1, r2];
}
function getChatColor(buf, rect, colors) {
    var bestscore = -1.0;
    var best = null;
    var b2 = 0.0;
    var data = buf.data;
    for (let col of colors) {
        var score = 0.0;
        for (var y = rect.y; y < rect.y + rect.height; y++) {
            for (var x = rect.x; x < rect.x + rect.width; x++) {
                if (x < 0 || x + 1 >= buf.width) {
                    continue;
                }
                if (y < 0 || y + 1 >= buf.width) {
                    continue;
                }
                let i1 = buf.pixelOffset(x, y);
                let i2 = buf.pixelOffset(x + 1, y + 1);
                var pixel1 = unblend(data[i1 + 0], data[i1 + 1], data[i1 + 2], col[0], col[1], col[2]);
                var pixel2 = unblend(data[i2 + 0], data[i2 + 1], data[i2 + 2], col[0], col[1], col[2]);
                //TODO this is from c# can simplify a bit
                var s = (pixel1[0] / 255 * pixel1[1] / 255) * (pixel2[0] / 255 * (255.0 - pixel2[1]) / 255);
                score += s;
            }
        }
        if (score > bestscore) {
            b2 = bestscore;
            bestscore = score;
            best = col;
        }
        else if (score > b2) {
            b2 = score;
        }
    }
    //Console.WriteLine("color: " + bestcol + " - " + (bestscore - b2));
    //bestscore /= rect.width * rect.height;
    return best;
}
exports.getChatColor = getChatColor;
/**
 * reads a line of text with exactly known position and color. y should be the y coord of the text base line, x should be the first pixel of a new character
 */
function readLine(buffer, font, colors, x, y, forward, backward = false) {
    if (typeof colors[0] != "number" && colors.length == 1) {
        colors = colors[0];
    }
    var multicol = typeof colors[0] != "number";
    var allcolors = multicol ? colors : [colors];
    var detectcolor = function (sx, sy, backward) {
        var w = Math.floor(font.width * 1.5);
        if (backward) {
            sx -= w;
        }
        sy -= font.basey;
        return getChatColor(buffer, { x: sx, y: sy, width: w, height: font.height }, allcolors);
    };
    var fragments = [];
    var x1 = x;
    var x2 = x;
    var maxspaces = (typeof font.maxspaces == "number" ? font.maxspaces : 1);
    let fragtext = "";
    let fraghadprimary = false;
    var lastcol = null;
    let addfrag = (forward) => {
        if (!fragtext) {
            return;
        }
        let frag = {
            text: fragtext,
            color: lastcol,
            index: 0,
            xstart: x + (forward ? fragstartdx : fragenddx),
            xend: x + (forward ? fragenddx : fragstartdx)
        };
        if (forward) {
            fragments.push(frag);
        }
        else {
            fragments.unshift(frag);
        }
        fragtext = "";
        fragstartdx = dx;
        fraghadprimary = false;
    };
    for (var dirforward of [true, false]) {
        //init vars
        if (dirforward && !forward) {
            continue;
        }
        if (!dirforward && !backward) {
            continue;
        }
        var dx = 0;
        var fragstartdx = dx;
        var fragenddx = dx;
        var triedspaces = 0;
        var triedrecol = false;
        var col = multicol ? null : colors;
        while (true) {
            col = col || detectcolor(x + dx, y, !dirforward);
            var chr = (col ? readChar(buffer, font, col, x + dx, y, !dirforward, true) : null);
            if (col == null || chr == null) {
                if (triedspaces < maxspaces) {
                    dx += (dirforward ? 1 : -1) * font.spacewidth;
                    triedspaces++;
                    continue;
                }
                if (multicol && !triedrecol && fraghadprimary) {
                    dx -= (dirforward ? 1 : -1) * triedspaces * font.spacewidth;
                    triedspaces = 0;
                    col = null;
                    triedrecol = true;
                    continue;
                }
                if (dirforward) {
                    x2 = x + dx - font.spacewidth;
                }
                else {
                    x1 = x + dx + font.spacewidth;
                }
                break;
            }
            else {
                if (lastcol && (col[0] != lastcol[0] || col[1] != lastcol[1] || col[2] != lastcol[2])) {
                    addfrag(dirforward);
                }
                var spaces = "";
                for (var a = 0; a < triedspaces; a++) {
                    spaces += " ";
                }
                if (dirforward) {
                    fragtext += spaces + chr.chr;
                }
                else {
                    fragtext = chr.chr + spaces + fragtext;
                }
                if (!chr.basechar.secondary) {
                    fraghadprimary = true;
                }
                triedspaces = 0;
                triedrecol = false;
                dx += (dirforward ? 1 : -1) * chr.basechar.width;
                fragenddx = dx;
                lastcol = col;
            }
        }
        if (lastcol && fraghadprimary) {
            addfrag(dirforward);
        }
    }
    fragments.forEach((f, i) => f.index = i);
    return {
        debugArea: { x: x1, y: y - 9, w: x2 - x1, h: 10 },
        text: fragments.map(f => f.text).join(""),
        fragments
    };
}
exports.readLine = readLine;
/**
 * Reads a line of text that uses a smallcaps font, these fonts can have duplicate chars that only have a different amount of
 * empty space after the char before the next char starts.
 * The coordinates should be near the end of the string, or a rectangle with high 1 containing all points where the string can end.
 */
function readSmallCapsBackwards(buffer, font, cols, x, y, w = -1, h = -1) {
    if (w == -1) {
        w = font.width + font.spacewidth;
        x -= Math.ceil(w / 2);
    }
    if (h == -1) {
        h = 7;
        y -= 1;
    }
    var matchedchar = null;
    var sorted = (cols.length == 1 ? [{ col: cols[0], score: 1 }] : getChatColorMono(buffer, new base_1.Rect(x, y - font.basey, w, h), cols));
    //loop until we have a match (max 2 cols)
    for (var a = 0; a < 2 && a < sorted.length && matchedchar == null; a++) {
        for (var cx = x + w - 1; cx >= x; cx--) {
            var best = 1000; //TODO finetune score constants
            var bestchar = null;
            for (var cy = y; cy < y + h; cy++) {
                var chr = readChar(buffer, font, sorted[a].col, cx, cy, true, false);
                if (chr != null && chr.sizescore < best) {
                    best = chr.sizescore;
                    bestchar = chr;
                }
            }
            if (bestchar) {
                matchedchar = bestchar;
                break;
            }
        }
    }
    if (matchedchar == null) {
        return { text: "", debugArea: { x, y, w, h } };
    }
    return readLine(buffer, font, cols, matchedchar.x, matchedchar.y, false, true);
}
exports.readSmallCapsBackwards = readSmallCapsBackwards;
/**
 * Reads a single character at the exact given location
 * @param x exact x location of the start of the character domain (includes part of the spacing between characters)
 * @param y exact y location of the baseline pixel of the character
 * @param backwards read in backwards direction, the x location should be the first pixel after the character domain in that case
 */
function readChar(buffer, font, col, x, y, backwards, allowSecondary) {
    y -= font.basey;
    var shiftx = 0;
    var shifty = font.basey;
    var shadow = font.shadow;
    var debugobj = null;
    var debugimg = null;
    if (exports.debug.trackread) {
        var name = x + ";" + y + " " + JSON.stringify(col);
        if (!exports.debugout[name]) {
            exports.debugout[name] = [];
        }
        debugobj = exports.debugout[name];
    }
    //===== make sure the full domain is inside the bitmap/buffer ======
    if (y < 0 || y + font.height >= buffer.height) {
        return null;
    }
    if (!backwards) {
        if (x < 0 || x + font.width > buffer.width) {
            return null;
        }
    }
    else {
        if (x - font.width < 0 || x > buffer.width) {
            return null;
        }
    }
    //====== start reading the char ======
    var scores = [];
    charloop: for (var chr = 0; chr < font.chars.length; chr++) {
        var chrobj = font.chars[chr];
        if (chrobj.secondary && !allowSecondary) {
            continue;
        }
        const scoreobj = { score: 0, sizescore: 0, chr: chrobj };
        var chrx = (backwards ? x - chrobj.width : x);
        if (exports.debug.trackread) {
            debugimg = new base_1.ImageData(font.width, font.height);
        }
        for (var a = 0; a < chrobj.pixels.length;) {
            var i = (chrx + chrobj.pixels[a]) * 4 + (y + chrobj.pixels[a + 1]) * buffer.width * 4;
            var penalty = 0;
            if (!shadow) {
                penalty = canblend(buffer.data[i], buffer.data[i + 1], buffer.data[i + 2], col[0], col[1], col[2], chrobj.pixels[a + 2] / 255);
                a += 3;
            }
            else {
                var lum = chrobj.pixels[a + 3] / 255;
                penalty = canblend(buffer.data[i], buffer.data[i + 1], buffer.data[i + 2], col[0] * lum, col[1] * lum, col[2] * lum, chrobj.pixels[a + 2] / 255);
                a += 4;
            }
            scoreobj.score += penalty;
            // Short circuit the loop as soon as the penalty threshold (400) is reached
            if (!debugobj && scoreobj.score > 400) {
                continue charloop;
            }
            //TODO add compiler flag to this to remove it for performance
            if (debugimg) {
                debugimg.setPixel(chrobj.pixels[a], chrobj.pixels[a + 1], [penalty, penalty, penalty, 255]);
            }
        }
        scoreobj.sizescore = scoreobj.score - chrobj.bonus;
        if (debugobj) {
            debugobj.push({ chr: chrobj.chr, score: scoreobj.sizescore, rawscore: scoreobj.score, img: debugimg });
        }
        scores.push(scoreobj);
    }
    if (exports.debug.printcharscores) {
        scores.sort((a, b) => a.sizescore - b.sizescore);
        scores.slice(0, 5).forEach(q => console.log(q.chr.chr, q.score.toFixed(3), q.sizescore.toFixed(3)));
    }
    let winchr = null;
    for (const chrscore of scores) {
        if (!winchr || (chrscore && chrscore.sizescore < winchr.sizescore))
            winchr = chrscore;
    }
    if (!winchr || winchr.score > 400) {
        return null;
    }
    return { chr: winchr.chr.chr, basechar: winchr.chr, x: x + shiftx, y: y + shifty, score: winchr.score, sizescore: winchr.sizescore };
}
exports.readChar = readChar;
function loadFontImage(img, meta) {
    var bg = null;
    var pxheight = img.height - 1;
    if (meta.unblendmode == "removebg") {
        pxheight /= 2;
    }
    var inimg = img.clone({ x: 0, y: 0, width: img.width, height: pxheight });
    var outimg;
    if (meta.unblendmode == "removebg") {
        bg = img.clone({ x: 0, y: pxheight + 1, width: img.width, height: pxheight });
        outimg = unblendKnownBg(inimg, bg, meta.shadow, meta.color[0], meta.color[1], meta.color[2]);
    }
    else if (meta.unblendmode == "raw") {
        outimg = unblendTrans(inimg, meta.shadow, meta.color[0], meta.color[1], meta.color[2]);
    }
    else if (meta.unblendmode == "blackbg") {
        outimg = unblendBlackBackground(inimg, meta.color[0], meta.color[1], meta.color[2]);
    }
    else {
        throw new Error("no unblend mode");
    }
    var unblended = new base_1.ImageData(img.width, pxheight + 1);
    outimg.copyTo(unblended, 0, 0, outimg.width, outimg.height, 0, 0);
    img.copyTo(unblended, 0, pxheight, img.width, 1, 0, pxheight);
    return generateFont(unblended, meta.chars, meta.seconds, meta.bonus || {}, meta.basey, meta.spacewidth, meta.treshold, meta.shadow);
}
exports.loadFontImage = loadFontImage;
/**
 * Generates a font json description to use in reader functions
 * @param unblended A source image with all characters lined up. The image should be unblended into components using the unblend functions
 * The lowest pixel line of this image is used to mark the location and size of the charecters if the red component is 255 it means there is a character on that pixel column
 * @param chars A string containing all the characters of the image in the same order
 * @param seconds A string with characters that are considered unlikely and should only be detected if no other character is possible.
 * For example the period (.) character matches positive inside many other characters and should be marked as secondary
 * @param bonusses An object that contains bonus scores for certain difficult characters to make the more likely to be red.
 * @param basey The y position of the baseline pixel of the font
 * @param spacewidth the number of pixels a space takes
 * @param treshold minimal color match proportion (0-1) before a pixel is used for the font
 * @param shadow whether this font also uses the black shadow some fonts have. The "unblended" image should be unblended correspondingly
 * @returns a javascript object describing the font which is used as input for the different read functions
 */
function generateFont(unblended, chars, seconds, bonusses, basey, spacewidth, treshold, shadow) {
    //settings vars
    treshold *= 255;
    //initial vars
    var miny = unblended.height - 1;
    var maxy = 0;
    var font = { chars: [], width: 0, spacewidth: spacewidth, shadow: shadow, height: 0, basey: 0 };
    var ds = false;
    var chardata = [];
    //index all chars
    for (var dx = 0; dx < unblended.width; dx++) {
        var i = 4 * dx + 4 * unblended.width * (unblended.height - 1);
        if (unblended.data[i] == 255 && unblended.data[i + 3] == 255) {
            if (ds === false) {
                ds = dx;
            }
        }
        else {
            if (ds !== false) {
                //char found, start detection
                var de = dx;
                var char = chars[chardata.length];
                var chr = {
                    ds: ds,
                    de: de,
                    width: de - ds,
                    chr: char,
                    bonus: (bonusses && bonusses[char]) || 0,
                    secondary: seconds.indexOf(chars[chardata.length]) != -1,
                    pixels: []
                };
                chardata.push(chr);
                font.width = Math.max(font.width, chr.width);
                for (x = 0; x < de - ds; x++) {
                    for (y = 0; y < unblended.height - 1; y++) {
                        var i = (x + ds) * 4 + y * unblended.width * 4;
                        if (unblended.data[i] >= treshold) {
                            miny = Math.min(miny, y);
                            maxy = Math.max(maxy, y);
                        }
                    }
                }
                ds = false;
            }
        }
    }
    font.height = maxy + 1 - miny;
    font.basey = basey - miny;
    //detect all pixels
    for (var a in chardata) {
        var chr = chardata[a];
        for (var x = 0; x < chr.width; x++) {
            for (var y = 0; y < maxy + 1 - miny; y++) {
                var i = (x + chr.ds) * 4 + (y + miny) * unblended.width * 4;
                if (unblended.data[i] >= treshold) {
                    chr.pixels.push(x, y);
                    chr.pixels.push(unblended.data[i]);
                    if (shadow) {
                        chr.pixels.push(unblended.data[i + 1]);
                    }
                    chr.bonus += 5;
                }
            }
        }
        //prevent js from doing the thing with unnecessary output precision
        chr.bonus = +chr.bonus.toFixed(3);
        font.chars.push({ width: chr.width, bonus: chr.bonus, chr: chr.chr, pixels: chr.pixels, secondary: chr.secondary });
    }
    return font;
}
exports.generateFont = generateFont;


/***/ },

/***/ "alt1/base"
/*!**************************************************************************************************!*\
  !*** external {"root":"A1lib","commonjs2":"alt1/base","commonjs":"alt1/base","amd":"alt1/base"} ***!
  \**************************************************************************************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE_alt1_base__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./src/ocr/index.ts");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});
;

/* ======================== 12pt.js (ocr font) ======================== */
(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["chatbox/12pt"] = factory();
	else
		root["Alt1Fonts"] = root["Alt1Fonts"] || {}, root["Alt1Fonts"]["chatbox"] = root["Alt1Fonts"]["chatbox"] || {}, root["Alt1Fonts"]["chatbox"]["12pt"] = factory();
})(globalThis, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/fonts/chatbox/12pt.fontmeta.json"
/*!**********************************************!*\
  !*** ./src/fonts/chatbox/12pt.fontmeta.json ***!
  \**********************************************/
(module) {

module.exports = /*#__PURE__*/JSON.parse('{"chars":[{"width":7,"bonus":145,"chr":"a","pixels":[1,7,249,255,1,8,252,254,2,3,196,255,2,6,203,255,2,8,249,36,2,9,255,241,3,3,239,255,3,4,196,2,3,6,237,255,3,7,203,4,3,9,223,249,3,10,241,0,4,3,221,255,4,4,246,115,4,6,241,255,4,7,240,45,4,10,218,0,5,4,249,217,5,5,247,250,5,6,245,254,5,7,254,245,5,8,245,254,5,9,244,241,6,5,212,0,6,6,242,0,6,7,244,0,6,8,244,0,6,9,244,0,6,10,231,0],"secondary":false},{"width":8,"bonus":195,"chr":"b","pixels":[1,0,243,255,1,1,245,254,1,2,243,254,1,3,236,252,1,4,255,255,1,5,255,255,1,6,250,254,1,7,255,255,1,8,255,255,1,9,202,244,2,1,244,0,2,2,244,0,2,3,249,127,2,4,245,143,2,5,255,15,2,6,255,0,2,7,249,17,2,8,255,141,2,9,255,116,2,10,193,0,3,3,231,255,3,9,241,236,4,3,233,255,4,4,232,16,4,9,233,255,4,10,223,0,5,4,249,192,5,8,189,255,5,9,157,245,5,10,233,0,6,4,203,159,6,5,243,222,6,6,240,250,6,7,217,246,6,8,161,199,6,9,191,11,7,6,211,0,7,7,235,0,7,8,210,0],"secondary":false},{"width":6,"bonus":105,"chr":"c","pixels":[1,4,173,255,1,5,251,255,1,6,250,255,1,7,254,255,1,8,181,253,2,3,171,255,2,5,179,26,2,6,252,0,2,7,250,20,2,8,255,142,2,9,232,197,3,3,233,255,3,4,172,7,3,9,247,245,3,10,179,0,4,3,231,255,4,4,235,18,4,9,230,255,4,10,237,0,5,4,232,13,5,10,230,0],"secondary":false},{"width":8,"bonus":220,"chr":"d","pixels":[1,4,173,255,1,5,253,255,1,6,250,255,1,7,253,255,1,8,180,253,2,3,175,255,2,4,167,243,2,5,181,35,2,6,253,0,2,7,250,21,2,8,254,153,2,9,232,197,3,3,237,255,3,4,178,11,3,5,159,0,3,9,248,244,3,10,179,0,4,3,223,255,4,4,238,19,4,9,222,254,4,10,238,0,5,4,246,194,5,8,173,255,5,10,222,0,6,0,243,255,6,1,245,254,6,2,245,254,6,3,245,254,6,4,248,251,6,5,252,247,6,6,246,253,6,7,245,254,6,8,246,253,6,9,250,244,7,1,244,0,7,2,244,0,7,3,244,0,7,4,244,0,7,5,244,0,7,6,244,0,7,7,244,0,7,8,244,0,7,9,244,0,7,10,239,0],"secondary":false},{"width":7,"bonus":150,"chr":"e","pixels":[1,4,173,255,1,5,251,255,1,6,255,255,1,7,251,255,1,8,175,253,2,3,184,255,2,5,177,22,2,6,254,240,2,7,255,8,2,8,253,132,2,9,229,195,3,3,237,255,3,4,184,4,3,6,240,254,3,7,240,0,3,9,245,245,3,10,175,0,4,3,179,255,4,4,246,149,4,6,241,255,4,7,240,0,4,9,232,255,4,10,236,0,5,4,224,170,5,5,239,234,5,6,239,251,5,7,241,0,5,10,232,0,6,6,219,0,6,7,235,0],"secondary":false},{"width":4,"bonus":115,"chr":"f","pixels":[0,3,213,255,1,1,245,255,1,2,246,254,1,3,255,255,1,4,253,246,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,0,231,255,2,2,245,0,2,3,254,240,2,4,255,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,3,0,227,255,3,1,233,11,3,4,240,0],"secondary":false},{"width":8,"bonus":260,"chr":"g","pixels":[1,4,173,255,1,5,253,255,1,6,250,255,1,7,253,255,1,8,180,253,2,3,175,255,2,4,163,243,2,5,181,34,2,6,253,0,2,7,250,21,2,8,253,151,2,9,232,197,2,12,229,247,3,3,237,255,3,4,177,10,3,5,156,0,3,9,247,245,3,10,179,0,3,12,243,254,3,13,222,0,4,3,221,255,4,4,238,19,4,9,222,254,4,10,238,0,4,12,232,255,4,13,242,0,5,4,245,193,5,8,175,255,5,10,228,59,5,11,173,255,5,12,171,248,5,13,232,0,6,3,239,255,6,4,247,252,6,5,252,247,6,6,246,253,6,7,245,254,6,8,246,253,6,9,251,248,6,10,238,241,6,11,180,228,6,12,180,28,6,13,166,0,7,4,240,0,7,5,244,0,7,6,244,0,7,7,244,0,7,8,244,0,7,9,244,0,7,10,244,0,7,11,225,0,7,12,161,0],"secondary":false},{"width":7,"bonus":175,"chr":"h","pixels":[1,0,243,255,1,1,245,254,1,2,245,254,1,3,238,253,1,4,254,255,1,5,255,255,1,6,247,253,1,7,245,254,1,8,245,254,1,9,245,254,2,1,244,0,2,2,244,0,2,3,249,126,2,4,244,125,2,5,254,12,2,6,255,0,2,7,246,0,2,8,244,0,2,9,244,0,2,10,244,0,3,3,237,255,4,3,221,255,4,4,245,118,5,4,248,211,5,5,246,248,5,6,245,254,5,7,245,254,5,8,245,254,5,9,245,254,6,5,205,0,6,6,240,0,6,7,244,0,6,8,244,0,6,9,244,0,6,10,244,0],"secondary":false},{"width":3,"bonus":80,"chr":"i","pixels":[1,0,181,255,1,3,243,255,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,1,182,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0],"secondary":false},{"width":3,"bonus":115,"chr":"j","pixels":[0,12,236,255,0,13,186,0,1,0,181,255,1,3,243,255,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,1,10,245,253,1,11,227,251,1,13,236,0,2,1,182,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,2,11,243,0,2,12,223,0],"secondary":false},{"width":6,"bonus":155,"chr":"k","pixels":[1,0,243,255,1,1,245,254,1,2,245,254,1,3,245,254,1,4,245,254,1,5,245,254,1,6,252,254,1,7,248,255,1,8,245,254,1,9,245,254,2,1,244,0,2,2,244,0,2,3,244,0,2,4,244,0,2,5,247,90,2,6,253,228,2,7,251,23,2,8,248,0,2,9,244,0,2,10,244,0,3,5,201,255,3,6,213,229,3,7,248,203,4,3,165,255,4,4,177,255,4,6,201,2,4,7,221,134,4,8,251,242,5,4,166,3,5,5,177,0,5,9,252,211],"secondary":false},{"width":3,"bonus":100,"chr":"l","pixels":[1,0,243,255,1,1,245,254,1,2,245,254,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,1,244,0,2,2,244,0,2,3,244,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0],"secondary":false},{"width":11,"bonus":225,"chr":"m","pixels":[1,3,208,255,1,4,254,255,1,5,255,255,1,6,246,254,1,7,245,254,1,8,245,254,1,9,245,254,2,4,229,134,2,5,254,12,2,6,255,0,2,7,245,0,2,8,244,0,2,9,244,0,2,10,244,0,3,3,237,255,4,3,227,255,4,4,245,116,5,4,254,251,5,5,255,255,5,6,245,254,5,7,245,254,5,8,245,254,5,9,245,254,6,4,158,191,6,5,250,8,6,6,255,0,6,7,244,0,6,8,244,0,6,9,244,0,6,10,244,0,7,3,237,255,8,3,223,255,8,4,246,116,9,4,249,210,9,5,246,248,9,6,245,254,9,7,245,254,9,8,245,254,9,9,245,254,10,5,205,0,10,6,239,0,10,7,244,0,10,8,244,0,10,9,244,0,10,10,244,0],"secondary":false},{"width":7,"bonus":145,"chr":"n","pixels":[1,3,208,255,1,4,254,255,1,5,255,255,1,6,246,254,1,7,245,254,1,8,245,254,1,9,245,254,2,4,229,134,2,5,254,12,2,6,255,0,2,7,245,0,2,8,244,0,2,9,244,0,2,10,244,0,3,3,237,255,4,3,223,255,4,4,245,118,5,4,249,210,5,5,246,248,5,6,245,254,5,7,245,254,5,8,245,254,5,9,245,254,6,5,205,0,6,6,239,0,6,7,244,0,6,8,244,0,6,9,244,0,6,10,244,0],"secondary":false},{"width":8,"bonus":160,"chr":"o","pixels":[1,4,167,255,1,5,251,255,1,6,250,255,1,7,250,255,1,8,168,250,2,3,163,255,2,4,159,245,2,5,175,31,2,6,252,0,2,7,250,23,2,8,253,156,2,9,223,189,3,3,231,255,3,4,165,11,3,9,249,245,3,10,165,0,4,3,225,255,4,4,232,21,4,9,226,255,4,10,239,0,5,4,248,198,5,8,195,255,5,10,226,0,6,4,188,155,6,5,244,218,6,6,239,249,6,7,215,246,6,8,155,191,6,9,196,6,7,6,208,0,7,7,234,0,7,8,207,0],"secondary":false},{"width":8,"bonus":195,"chr":"p","pixels":[1,3,211,255,1,4,255,255,1,5,255,255,1,6,248,255,1,7,255,255,1,8,255,255,1,9,236,252,1,10,245,253,1,11,245,254,1,12,245,254,2,4,235,149,2,5,255,12,2,6,255,0,2,7,249,18,2,8,255,146,2,9,255,114,2,10,234,0,2,11,243,0,2,12,244,0,2,13,244,0,3,3,219,255,3,9,240,235,4,3,233,255,4,4,221,22,4,9,234,254,4,10,222,0,5,4,250,199,5,8,199,255,5,9,159,242,5,10,233,0,6,4,203,159,6,5,245,220,6,6,241,249,6,7,217,246,6,8,163,197,6,9,201,10,7,6,211,0,7,7,235,0,7,8,210,0],"secondary":false},{"width":8,"bonus":220,"chr":"q","pixels":[1,4,173,255,1,5,253,255,1,6,250,255,1,7,253,255,1,8,181,253,2,3,175,255,2,4,163,243,2,5,182,34,2,6,253,0,2,7,250,21,2,8,254,153,2,9,232,197,3,3,237,255,3,4,177,10,3,5,155,0,3,9,249,245,3,10,179,0,4,3,223,255,4,4,238,19,4,9,222,254,4,10,239,0,5,4,246,192,5,8,173,255,5,10,227,41,6,3,237,255,6,4,247,252,6,5,252,247,6,6,246,253,6,7,245,254,6,8,246,253,6,9,251,248,6,10,248,251,6,11,245,254,6,12,245,254,7,4,238,0,7,5,244,0,7,6,244,0,7,7,244,0,7,8,244,0,7,9,244,0,7,10,244,0,7,11,244,0,7,12,244,0,7,13,244,0],"secondary":false},{"width":5,"bonus":85,"chr":"r","pixels":[1,3,205,255,1,4,247,253,1,5,255,255,1,6,246,254,1,7,245,254,1,8,245,254,1,9,245,254,2,4,238,180,2,5,247,29,2,6,255,0,2,7,245,0,2,8,244,0,2,9,244,0,2,10,244,0,3,3,231,255,3,5,168,0,4,4,231,0],"secondary":false},{"width":7,"bonus":125,"chr":"s","pixels":[1,4,251,255,1,5,225,253,1,9,198,251,2,3,219,255,2,5,253,139,2,6,240,146,2,9,243,251,2,10,195,0,3,3,239,255,3,4,219,0,3,6,243,241,3,9,237,255,3,10,240,0,4,3,229,255,4,4,241,25,4,6,184,245,4,7,243,139,4,9,197,255,4,10,237,0,5,4,233,43,5,7,239,217,5,8,236,233,5,10,198,0,6,8,203,0,6,9,215,0],"secondary":false},{"width":4,"bonus":95,"chr":"t","pixels":[0,3,211,255,1,2,233,255,1,3,255,255,1,4,253,246,1,5,245,254,1,6,245,254,1,7,245,254,1,8,253,255,2,3,253,241,2,4,255,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,245,36,2,9,255,239,3,3,195,255,3,4,240,0,3,9,201,245,3,10,239,0],"secondary":false},{"width":7,"bonus":150,"chr":"u","pixels":[1,3,243,255,1,4,245,254,1,5,245,254,1,6,245,254,1,7,248,255,1,8,248,254,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,249,60,2,9,254,236,3,9,237,249,3,10,235,0,4,8,165,255,4,10,231,0,5,3,243,255,5,4,245,254,5,5,245,254,5,6,245,254,5,7,245,254,5,8,246,253,5,9,249,245,6,4,244,0,6,5,244,0,6,6,244,0,6,7,244,0,6,8,244,0,6,9,244,0,6,10,240,0],"secondary":false},{"width":6,"bonus":120,"chr":"v","pixels":[0,3,211,255,1,4,238,170,1,5,246,246,1,6,207,246,2,5,160,8,2,6,243,78,2,7,234,171,2,8,239,242,2,9,195,247,3,7,168,202,3,8,237,225,3,9,250,216,3,10,189,0,4,5,219,255,4,6,223,255,4,7,158,217,4,8,154,74,4,9,209,0,4,10,212,0,5,3,231,255,5,4,167,221,5,5,162,88,5,6,220,0,5,7,223,0],"secondary":false},{"width":9,"bonus":200,"chr":"w","pixels":[0,3,187,255,1,4,227,164,1,5,229,229,1,6,244,252,1,7,187,253,2,6,208,16,2,7,246,105,2,8,244,223,2,9,255,255,3,6,217,255,3,7,213,253,3,8,183,190,3,9,223,70,3,10,255,0,4,3,245,255,4,4,212,254,4,6,158,50,4,7,218,0,4,8,211,0,5,4,252,185,5,5,251,237,5,6,210,218,6,5,185,11,6,6,239,76,6,7,220,161,6,8,232,237,6,9,224,250,7,6,163,251,7,7,229,245,7,8,242,240,7,9,240,174,7,10,220,0,8,3,231,255,8,4,233,255,8,5,180,237,8,6,162,162,8,7,174,56,8,8,220,0,8,9,228,0,8,10,164,0],"secondary":false},{"width":6,"bonus":105,"chr":"x","pixels":[1,3,209,255,1,4,206,222,1,8,202,255,1,9,186,254,2,4,230,133,2,5,248,238,2,6,169,240,2,7,229,255,2,9,202,0,2,10,185,0,3,5,225,227,3,6,254,240,3,7,224,198,3,8,231,22,4,4,231,255,4,6,201,8,4,7,247,132,4,8,247,237,5,3,177,255,5,5,231,0,5,9,250,207],"secondary":false},{"width":6,"bonus":150,"chr":"y","pixels":[0,3,205,255,0,12,201,255,1,4,238,183,1,5,247,249,1,6,179,247,1,12,231,255,1,13,201,0,2,5,176,20,2,6,246,100,2,7,231,201,2,8,233,245,2,10,155,255,2,11,237,255,2,13,231,0,3,7,178,187,3,8,242,222,3,9,249,215,3,10,194,156,3,11,165,34,3,12,237,0,4,5,217,255,4,6,225,255,4,7,159,219,4,9,211,0,4,10,210,0,5,3,235,255,5,4,170,226,5,5,162,96,5,6,218,1,5,7,225,0],"secondary":false},{"width":6,"bonus":115,"chr":"z","pixels":[1,3,191,255,1,9,251,255,2,3,239,255,2,4,191,0,2,7,217,255,2,9,250,248,2,10,252,0,3,3,239,255,3,4,241,19,3,5,161,255,3,6,208,255,3,8,218,0,3,9,248,246,3,10,243,0,4,3,249,255,4,4,253,227,4,6,162,7,4,7,208,0,4,9,239,255,4,10,240,0,5,4,251,39,5,5,225,0,5,10,240,0],"secondary":false},{"width":8,"bonus":175,"chr":"A","pixels":[0,9,208,255,1,6,179,255,1,7,235,255,1,8,165,242,1,10,208,0,2,4,231,255,2,5,177,252,2,6,247,251,2,7,187,39,2,8,235,0,2,9,157,0,3,1,215,255,3,2,202,255,3,4,158,32,3,5,232,0,3,6,247,239,3,7,244,25,4,2,249,223,4,3,242,203,4,4,165,156,4,6,231,255,4,7,234,26,5,3,226,69,5,4,230,173,5,5,242,246,5,6,251,255,5,7,241,105,6,5,159,14,6,6,241,96,6,7,254,186,6,8,245,249,6,9,164,251,7,8,192,36,7,9,246,124,7,10,161,0],"secondary":false},{"width":8,"bonus":260,"chr":"B","pixels":[1,1,255,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,255,255,1,6,245,254,1,7,245,254,1,8,245,254,1,9,255,255,2,1,239,255,2,2,255,0,2,3,244,0,2,4,244,0,2,5,254,240,2,6,255,0,2,7,244,0,2,8,244,0,2,9,254,240,2,10,255,0,3,1,241,255,3,2,240,0,3,5,241,255,3,6,240,0,3,9,239,255,3,10,240,0,4,1,237,255,4,2,242,13,4,5,255,255,4,6,243,19,4,9,235,255,4,10,240,0,5,1,181,255,5,2,247,150,5,5,201,251,5,6,255,152,5,9,176,251,5,10,236,0,6,2,237,209,6,3,245,241,6,4,173,227,6,5,155,27,6,6,237,190,6,7,246,242,6,8,195,238,6,9,160,43,6,10,173,0,7,3,194,0,7,4,232,0,7,5,154,0,7,7,177,0,7,8,233,0,7,9,182,0],"secondary":false},{"width":8,"bonus":140,"chr":"C","pixels":[1,3,199,255,1,4,253,255,1,5,251,255,1,6,252,254,1,7,206,255,2,2,235,255,2,4,203,25,2,5,254,0,2,6,251,19,2,7,253,99,2,8,251,239,3,1,191,255,3,3,235,0,3,9,251,215,4,1,237,255,4,2,193,9,4,9,248,252,4,10,212,0,5,1,237,255,5,2,238,10,5,9,240,254,5,10,245,0,6,1,189,255,6,2,241,69,6,9,170,255,6,10,240,0,7,2,189,0,7,10,170,0],"secondary":false},{"width":9,"bonus":240,"chr":"D","pixels":[1,1,255,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,255,255,2,1,239,255,2,2,255,0,2,3,244,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,254,240,2,10,255,0,3,1,243,255,3,2,240,0,3,9,245,255,3,10,240,0,4,1,233,255,4,2,244,25,4,9,227,255,4,10,245,0,5,1,165,255,5,2,244,138,5,9,167,236,5,10,227,0,6,2,248,242,6,3,207,192,6,7,167,255,6,8,229,255,6,9,160,43,6,10,154,0,7,3,248,163,7,4,242,233,7,5,242,251,7,6,222,248,7,7,179,209,7,8,176,36,7,9,229,0,8,4,158,0,8,5,222,0,8,6,238,0,8,7,216,0],"secondary":false},{"width":6,"bonus":180,"chr":"E","pixels":[1,1,255,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,255,255,1,6,245,254,1,7,245,254,1,8,245,254,1,9,255,255,2,1,239,255,2,2,255,0,2,3,244,0,2,4,244,0,2,5,254,240,2,6,255,0,2,7,244,0,2,8,244,0,2,9,254,240,2,10,255,0,3,1,239,255,3,2,240,0,3,5,239,255,3,6,240,0,3,9,239,255,3,10,240,0,4,1,239,255,4,2,240,0,4,5,239,255,4,6,240,0,4,9,239,255,4,10,240,0,5,1,157,255,5,2,240,0,5,6,240,0,5,9,157,255,5,10,240,0],"secondary":false},{"width":6,"bonus":150,"chr":"F","pixels":[1,1,255,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,255,255,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,1,239,255,2,2,255,0,2,3,244,0,2,4,244,0,2,5,254,240,2,6,255,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,3,1,239,255,3,2,240,0,3,5,239,255,3,6,240,0,4,1,239,255,4,2,240,0,4,5,239,255,4,6,240,0,5,1,157,255,5,2,240,0,5,6,240,0],"secondary":false},{"width":9,"bonus":210,"chr":"G","pixels":[1,3,190,255,1,4,253,255,1,5,251,255,1,6,255,255,1,7,211,252,2,2,235,255,2,4,196,31,2,5,254,0,2,6,251,23,2,7,255,106,2,8,252,242,3,1,171,255,3,3,236,0,3,8,161,150,3,9,251,201,4,1,233,255,4,2,176,23,4,9,249,251,4,10,198,0,5,1,241,255,5,2,233,0,5,5,239,255,5,9,240,254,5,10,245,0,6,1,221,255,6,2,243,34,6,5,241,255,6,6,242,38,6,9,225,255,6,10,240,0,7,2,226,52,7,5,235,255,7,6,254,245,7,7,245,254,7,8,245,254,7,9,186,226,7,10,225,0,8,6,236,0,8,7,244,0,8,8,244,0,8,9,244,0,8,10,165,0],"secondary":false},{"width":8,"bonus":210,"chr":"H","pixels":[1,1,243,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,255,255,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,2,244,0,2,3,244,0,2,4,244,0,2,5,254,240,2,6,255,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,3,5,239,255,3,6,240,0,4,5,239,255,4,6,240,0,5,5,241,255,5,6,242,38,6,1,243,255,6,2,245,254,6,3,245,254,6,4,245,254,6,5,245,254,6,6,254,245,6,7,245,254,6,8,245,254,6,9,245,254,7,2,244,0,7,3,244,0,7,4,244,0,7,5,244,0,7,6,244,0,7,7,244,0,7,8,244,0,7,9,244,0,7,10,244,0],"secondary":false},{"width":4,"bonus":110,"chr":"I","pixels":[1,1,211,255,1,9,209,255,2,1,253,255,2,2,253,246,2,3,245,254,2,4,245,254,2,5,245,254,2,6,245,254,2,7,245,254,2,8,245,254,2,9,254,255,2,10,209,0,3,1,191,255,3,2,254,0,3,3,244,0,3,4,244,0,3,5,244,0,3,6,244,0,3,7,244,0,3,8,244,0,3,9,253,192,3,10,254,0],"secondary":false},{"width":3,"bonus":125,"chr":"J","pixels":[0,12,206,254,0,13,232,0,1,1,243,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,1,10,238,253,1,11,198,242,1,13,205,0,2,2,244,0,2,3,244,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,2,11,236,0,2,12,188,0],"secondary":false},{"width":7,"bonus":170,"chr":"K","pixels":[1,1,243,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,252,254,1,6,250,254,1,7,245,254,1,8,245,254,1,9,245,254,2,2,244,0,2,3,244,0,2,4,247,69,2,5,253,221,2,6,252,30,2,7,249,0,2,8,244,0,2,9,244,0,2,10,244,0,3,4,221,255,3,5,239,249,3,6,241,165,4,3,203,255,4,5,224,26,4,6,249,184,4,7,241,232,5,1,175,255,5,2,177,255,5,4,203,0,5,7,210,124,5,8,252,242,5,9,153,210,6,2,176,3,6,3,177,0,6,9,251,201],"secondary":false},{"width":6,"bonus":120,"chr":"L","pixels":[1,1,243,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,255,255,2,2,244,0,2,3,244,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,8,2,9,255,255,2,10,255,0,3,9,255,255,3,10,255,0,4,9,255,255,4,10,255,0,5,9,178,252,5,10,255,0],"secondary":false},{"width":10,"bonus":295,"chr":"M","pixels":[1,1,255,255,1,2,247,253,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,1,175,255,2,2,254,225,2,3,251,155,2,4,247,73,2,5,244,5,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,3,2,179,15,3,3,234,92,3,4,220,194,3,5,233,246,3,6,163,252,4,5,170,11,4,6,234,84,4,7,219,185,4,8,237,247,4,9,172,250,5,7,212,232,5,8,231,211,5,9,240,120,5,10,169,0,6,4,196,255,6,5,184,255,6,8,193,0,6,9,192,0,7,1,205,255,7,2,213,255,7,5,204,45,7,6,194,47,8,1,243,255,8,2,252,247,8,3,253,246,8,4,249,250,8,5,246,253,8,6,245,254,8,7,245,254,8,8,245,254,8,9,245,254,9,2,244,0,9,3,244,0,9,4,244,0,9,5,244,0,9,6,244,0,9,7,244,0,9,8,244,0,9,9,244,0,9,10,244,0],"secondary":false},{"width":9,"bonus":240,"chr":"N","pixels":[1,1,255,255,1,2,250,255,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,2,255,239,2,3,252,116,2,4,244,4,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,3,2,161,70,3,3,251,196,3,4,230,231,4,4,215,110,4,5,250,234,4,6,173,222,5,6,245,152,5,7,244,240,6,7,182,118,6,8,251,227,6,9,211,226,7,1,243,255,7,2,245,254,7,3,245,254,7,4,245,254,7,5,245,254,7,6,245,254,7,7,245,254,7,8,247,252,7,9,253,246,7,10,187,0,8,2,244,0,8,3,244,0,8,4,244,0,8,5,244,0,8,6,244,0,8,7,244,0,8,8,244,0,8,9,244,0,8,10,244,0],"secondary":false},{"width":10,"bonus":210,"chr":"O","pixels":[1,3,211,255,1,4,255,255,1,5,251,255,1,6,255,255,1,7,212,252,2,2,233,255,2,4,214,21,2,5,255,0,2,6,251,19,2,7,255,96,2,8,251,237,3,1,199,255,3,3,233,0,3,9,251,206,4,1,243,255,4,2,201,9,4,9,247,252,4,10,202,0,5,1,239,255,5,2,243,11,5,9,241,255,5,10,244,0,6,1,181,255,6,2,246,105,6,9,185,251,6,10,241,0,7,2,248,240,7,3,186,193,7,8,233,255,7,10,182,0,8,3,247,164,8,4,240,235,8,5,243,251,8,6,227,248,8,7,183,219,8,8,158,58,8,9,234,0,9,4,158,0,9,5,221,0,9,6,239,0,9,7,221,0,9,8,157,0],"secondary":false},{"width":7,"bonus":175,"chr":"P","pixels":[1,1,255,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,255,255,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,1,239,255,2,2,255,0,2,3,244,0,2,4,244,0,2,5,254,240,2,6,255,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,3,1,235,255,3,2,240,5,3,5,227,255,3,6,240,0,4,1,185,255,4,2,246,141,4,5,166,248,4,6,227,0,5,2,238,208,5,3,244,241,5,4,188,235,5,5,158,34,5,6,161,0,6,3,194,0,6,4,231,0,6,5,173,0],"secondary":false},{"width":10,"bonus":220,"chr":"Q","pixels":[1,3,211,255,1,4,255,255,1,5,251,255,1,6,255,255,1,7,212,252,2,2,233,255,2,4,214,21,2,5,255,0,2,6,251,19,2,7,255,96,2,8,251,237,3,1,199,255,3,3,233,0,3,9,251,206,4,1,243,255,4,2,201,9,4,9,247,252,4,10,202,0,5,1,239,255,5,2,243,11,5,9,254,255,5,10,247,90,6,1,181,255,6,2,246,105,6,9,211,253,6,10,254,237,6,11,165,184,7,2,248,240,7,3,186,193,7,8,231,255,7,10,217,53,7,11,253,234,8,3,247,164,8,4,240,235,8,5,242,251,8,6,222,248,8,7,179,217,8,8,158,60,8,9,232,0,8,12,232,0,9,4,158,0,9,5,221,0,9,6,238,0,9,7,216,0],"secondary":false},{"width":7,"bonus":200,"chr":"R","pixels":[1,1,255,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,255,255,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,2,1,239,255,2,2,255,0,2,3,244,0,2,4,244,0,2,5,254,240,2,6,255,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,3,1,235,255,3,2,240,3,3,5,249,255,3,6,244,80,4,1,189,255,4,2,246,133,4,5,178,252,4,6,254,196,4,7,224,240,5,2,239,208,5,3,244,244,5,4,188,235,5,6,176,0,5,7,212,87,5,8,246,211,5,9,235,242,6,3,195,0,6,4,234,0,6,5,173,0,6,9,219,94,6,10,223,0],"secondary":false},{"width":7,"bonus":150,"chr":"S","pixels":[1,2,241,255,1,3,253,255,1,4,210,250,1,9,214,250,2,1,209,255,2,3,241,8,2,4,254,172,2,5,237,170,2,9,244,252,2,10,210,0,3,1,239,255,3,2,210,0,3,5,252,248,3,6,169,43,3,9,235,255,3,10,241,0,4,1,225,255,4,2,241,29,4,5,172,240,4,6,252,190,4,9,177,253,4,10,235,0,5,2,231,46,5,6,224,195,5,7,248,236,5,8,198,236,5,10,176,0,6,7,171,0,6,8,230,0,6,9,183,0],"secondary":false},{"width":8,"bonus":135,"chr":"T","pixels":[1,1,239,255,2,1,239,255,2,2,240,0,3,1,241,255,3,2,242,38,4,1,255,255,4,2,254,245,4,3,245,254,4,4,245,254,4,5,245,254,4,6,245,254,4,7,245,254,4,8,245,254,4,9,245,254,5,1,239,255,5,2,255,0,5,3,244,0,5,4,244,0,5,5,244,0,5,6,244,0,5,7,244,0,5,8,244,0,5,9,244,0,5,10,244,0,6,1,239,255,6,2,240,0,7,2,240,0],"secondary":false},{"width":9,"bonus":190,"chr":"U","pixels":[1,1,243,255,1,2,245,254,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,252,254,1,8,164,251,2,2,244,0,2,3,244,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,245,21,2,8,254,172,2,9,213,168,3,9,244,233,4,9,240,254,4,10,223,0,5,9,211,255,5,10,239,0,6,8,205,255,6,10,212,0,7,1,243,255,7,2,245,254,7,3,245,254,7,4,245,254,7,5,245,254,7,6,243,254,7,7,216,247,7,9,205,1,8,2,244,0,8,3,244,0,8,4,244,0,8,5,244,0,8,6,244,0,8,7,242,0,8,8,209,0],"secondary":false},{"width":7,"bonus":155,"chr":"V","pixels":[0,1,211,255,1,2,239,172,1,3,247,247,1,4,214,247,2,3,163,9,2,4,244,80,2,5,238,175,2,6,247,247,2,7,209,247,3,6,165,11,3,7,245,94,3,8,247,227,3,9,254,255,4,6,199,255,4,7,242,255,4,8,198,214,4,9,230,87,4,10,254,0,5,3,199,255,5,4,245,255,5,5,180,242,5,6,161,134,5,7,200,11,5,8,242,0,5,9,166,0,6,1,247,255,6,2,184,244,6,3,162,140,6,4,202,15,6,5,245,0,6,6,171,0],"secondary":false},{"width":11,"bonus":295,"chr":"W","pixels":[0,1,187,255,1,2,230,179,1,3,238,240,1,4,246,253,1,5,186,253,2,3,161,0,2,4,228,34,2,5,248,96,2,6,227,173,2,7,227,229,2,8,238,250,2,9,180,254,3,6,180,195,3,7,230,214,3,8,248,225,3,9,247,168,3,10,180,0,4,3,183,255,4,4,239,255,4,5,192,253,4,6,156,194,4,7,160,77,4,8,193,2,4,9,219,0,4,10,163,0,5,1,255,255,5,2,236,252,5,3,182,174,5,4,187,19,5,5,240,0,5,6,190,0,6,2,255,134,6,3,251,212,6,4,244,244,6,5,168,247,7,4,213,32,7,5,242,105,7,6,225,194,7,7,236,244,7,8,205,250,8,6,168,170,8,7,227,190,8,8,252,239,8,9,246,223,9,3,185,255,9,4,241,255,9,5,219,255,9,6,175,225,9,7,162,140,9,8,177,36,9,9,236,0,9,10,216,0,10,1,223,255,10,2,182,222,10,3,171,139,10,4,193,37,10,5,242,0,10,6,219,0,10,7,154,0],"secondary":false},{"width":7,"bonus":150,"chr":"X","pixels":[0,9,166,255,1,1,187,255,1,2,231,233,1,8,231,255,1,10,166,0,2,2,209,101,2,3,249,229,2,4,178,223,2,6,208,255,2,7,170,255,2,9,231,0,3,4,249,217,3,5,255,255,3,6,167,203,3,7,208,0,3,8,170,0,4,3,211,255,4,4,160,247,4,5,225,89,4,6,254,215,4,7,217,206,5,1,169,255,5,2,211,255,5,4,211,0,5,5,155,0,5,7,233,130,5,8,249,243,6,2,170,7,6,3,212,0,6,9,249,178],"secondary":false},{"width":7,"bonus":115,"chr":"Y","pixels":[0,1,190,255,1,2,248,234,1,3,200,233,2,3,238,115,2,4,247,235,2,5,191,235,3,5,251,227,3,6,253,251,3,7,246,253,3,8,245,254,3,9,245,254,4,4,231,255,4,6,225,12,4,7,249,0,4,8,244,0,4,9,244,0,4,10,244,0,5,1,155,255,5,2,237,255,5,4,158,26,5,5,232,0,6,2,164,33,6,3,237,0],"secondary":false},{"width":8,"bonus":190,"chr":"Z","pixels":[1,1,239,255,1,9,251,255,2,1,239,255,2,2,240,0,2,7,221,255,2,8,182,252,2,9,251,249,2,10,252,0,3,1,239,255,3,2,240,0,3,5,161,255,3,6,233,255,3,8,222,0,3,9,250,244,3,10,245,0,4,1,239,255,4,2,240,0,4,4,233,255,4,5,167,245,4,6,168,27,4,7,233,0,4,9,239,255,4,10,240,0,5,1,245,255,5,2,250,183,5,3,221,255,5,5,233,0,5,6,160,0,5,9,239,255,5,10,240,0,6,1,251,255,6,2,251,143,6,3,183,14,6,4,222,0,6,9,239,255,6,10,240,0,7,2,252,0,7,10,240,0],"secondary":false},{"width":7,"bonus":190,"chr":"0","pixels":[1,2,173,255,1,3,245,255,1,4,254,255,1,5,248,254,1,6,254,255,1,7,238,254,1,8,157,255,2,1,203,255,2,3,184,46,2,4,245,1,2,5,254,0,2,6,247,1,2,7,254,33,2,8,247,139,2,9,233,218,3,1,243,255,3,2,206,13,3,9,250,250,3,10,199,0,4,1,169,255,4,2,251,185,4,8,181,255,4,9,181,251,4,10,245,0,5,2,208,141,5,3,237,209,5,4,232,243,5,5,241,252,5,6,228,250,5,7,206,240,5,8,161,182,5,9,184,14,5,10,178,0,6,4,194,0,6,5,222,0,6,6,238,0,6,7,224,0,6,8,194,0],"secondary":false},{"width":7,"bonus":105,"chr":"1","pixels":[1,2,191,255,2,2,165,253,2,3,201,46,3,1,243,255,3,2,250,249,3,3,251,248,3,4,245,254,3,5,245,254,3,6,245,254,3,7,245,254,3,8,245,254,3,9,245,254,4,2,244,0,4,3,244,0,4,4,244,0,4,5,244,0,4,6,244,0,4,7,244,0,4,8,244,0,4,9,244,0,4,10,244,0],"secondary":false},{"width":7,"bonus":140,"chr":"2","pixels":[1,9,253,255,2,1,203,255,2,8,191,255,2,9,248,251,2,10,253,0,3,1,241,255,3,2,203,2,3,6,181,255,3,7,170,253,3,9,251,243,3,10,244,0,4,1,201,255,4,2,247,124,4,5,219,255,4,7,181,2,4,8,169,0,4,9,240,254,4,10,240,0,5,2,241,203,5,3,243,245,5,4,199,241,5,6,220,0,5,9,239,255,5,10,240,0,6,3,192,0,6,4,233,0,6,5,188,0,6,10,240,0],"secondary":false},{"width":7,"bonus":160,"chr":"3","pixels":[1,9,197,250,2,1,221,255,2,5,205,255,2,9,243,251,2,10,193,0,3,1,239,255,3,2,221,1,3,5,255,255,3,6,209,17,3,9,235,255,3,10,239,0,4,1,199,255,4,2,247,126,4,4,169,255,4,5,187,248,4,6,255,148,4,9,177,252,4,10,235,0,5,2,242,211,5,3,241,243,5,4,159,219,5,5,173,18,5,6,233,195,5,7,245,241,5,8,193,237,5,9,157,44,5,10,175,0,6,3,200,0,6,4,230,0,6,7,178,0,6,8,232,0,6,9,179,0],"secondary":false},{"width":7,"bonus":160,"chr":"4","pixels":[1,6,157,255,1,7,253,255,2,5,211,255,2,7,247,243,2,8,254,28,3,3,189,255,3,6,212,0,3,7,242,248,3,8,238,30,4,2,203,255,4,4,198,46,4,5,163,56,4,7,237,255,4,8,241,64,5,1,243,255,5,2,249,250,5,3,252,247,5,4,247,252,5,5,245,254,5,6,245,254,5,7,255,255,5,8,254,246,5,9,246,253,6,2,244,0,6,3,244,0,6,4,244,0,6,5,244,0,6,6,244,0,6,7,254,237,6,8,255,28,6,9,245,0,6,10,244,0],"secondary":false},{"width":7,"bonus":170,"chr":"5","pixels":[1,1,175,255,1,2,197,255,1,3,219,255,1,4,231,255,1,9,203,251,2,1,243,255,2,2,191,69,2,3,203,32,2,4,252,234,2,5,232,2,2,9,243,251,2,10,200,0,3,1,239,255,3,2,244,0,3,4,236,252,3,5,233,22,3,9,229,255,3,10,240,0,4,1,239,255,4,2,240,0,4,4,163,255,4,5,248,185,4,8,173,255,4,9,154,247,4,10,229,0,5,2,240,0,5,5,221,183,5,6,247,235,5,7,225,246,5,8,165,215,5,9,177,16,6,6,159,0,6,7,227,0,6,8,217,0],"secondary":false},{"width":7,"bonus":175,"chr":"6","pixels":[1,3,205,255,1,4,251,255,1,5,255,255,1,6,251,255,1,7,250,254,1,8,166,251,2,2,202,255,2,4,228,134,2,5,253,120,2,6,255,4,2,7,251,18,2,8,252,139,2,9,228,202,3,1,217,255,3,3,202,0,3,4,238,250,3,9,247,245,3,10,181,0,4,1,241,255,4,2,218,0,4,4,196,255,4,5,246,152,4,9,184,254,4,10,238,0,5,2,242,2,5,5,236,190,5,6,245,240,5,7,228,248,5,8,178,225,5,9,161,35,5,10,183,0,6,6,176,0,6,7,231,0,6,8,222,0,6,9,157,0],"secondary":false},{"width":7,"bonus":135,"chr":"7","pixels":[1,1,239,255,2,1,239,255,2,2,240,0,3,1,239,255,3,2,240,0,3,7,171,255,3,8,247,255,3,9,181,241,4,1,239,255,4,2,240,0,4,5,199,255,4,6,237,255,4,7,162,215,4,8,180,41,4,9,248,0,4,10,171,0,5,1,243,255,5,2,246,117,5,3,223,255,5,4,212,255,5,5,153,171,5,6,201,13,5,7,237,0,6,1,253,255,6,2,251,182,6,4,223,0,6,5,212,0],"secondary":false},{"width":7,"bonus":190,"chr":"8","pixels":[1,2,245,255,1,3,251,255,1,4,160,243,1,6,217,255,1,7,251,255,1,8,242,254,2,1,215,255,2,3,246,12,2,4,254,185,2,5,247,243,2,7,217,1,2,8,252,66,2,9,253,219,3,1,239,255,3,2,216,0,3,5,247,235,3,6,235,8,3,9,243,251,3,10,217,0,4,1,201,255,4,2,246,113,4,4,209,255,4,5,210,230,4,6,246,177,4,9,195,255,4,10,239,0,5,2,244,215,5,3,237,241,5,5,210,11,5,6,230,176,5,7,247,238,5,8,201,240,5,10,195,0,6,3,206,0,6,4,224,0,6,7,159,0,6,8,231,0,6,9,189,0],"secondary":false},{"width":7,"bonus":155,"chr":"9","pixels":[1,2,229,255,1,3,251,255,1,4,243,254,2,1,211,255,2,3,229,0,2,4,252,72,2,5,253,221,2,9,241,255,3,1,233,255,3,2,211,6,3,5,235,247,3,6,220,0,3,9,209,255,3,10,241,0,4,2,246,161,4,6,236,80,4,8,241,255,4,10,209,0,5,2,195,147,5,3,237,224,5,4,241,252,5,5,245,245,5,6,233,231,5,7,184,215,5,8,163,78,5,9,242,0,6,4,208,0,6,5,238,0,6,6,235,0,6,7,211,0,6,8,155,0],"secondary":false},{"width":11,"bonus":220,"chr":"%","pixels":[1,3,251,255,1,4,253,255,2,2,229,255,2,4,253,41,2,5,254,233,3,2,219,255,3,3,237,83,3,5,228,250,3,6,232,0,3,9,217,255,4,3,250,226,4,4,231,245,4,6,235,99,4,7,217,255,4,10,218,0,5,4,229,62,5,5,248,205,5,6,200,220,5,8,217,6,6,3,166,255,6,4,197,255,6,5,170,220,6,6,252,247,6,7,252,251,6,8,247,253,7,2,209,255,7,4,166,2,7,5,244,214,7,6,161,57,7,7,244,0,7,8,249,40,7,9,254,234,8,3,210,0,8,5,197,254,8,6,222,102,8,9,230,250,8,10,234,0,9,6,242,210,9,7,242,248,9,8,213,245,9,10,226,0,10,7,199,0,10,8,235,0,10,9,205,0],"secondary":false},{"width":5,"bonus":125,"chr":"/","pixels":[1,8,167,255,1,9,227,255,1,10,219,255,1,11,172,235,2,4,173,255,2,5,233,255,2,6,212,255,2,7,167,228,2,8,156,143,2,9,176,38,2,10,228,0,2,11,220,0,2,12,158,0,3,0,181,255,3,1,237,255,3,2,203,255,3,3,163,221,3,4,156,129,3,5,180,27,3,6,233,0,3,7,212,0,4,0,157,115,4,1,185,18,4,2,237,0,4,3,203,0],"secondary":false},{"width":7,"bonus":90,"chr":"+","pixels":[1,6,239,255,2,6,241,255,2,7,242,38,3,3,243,255,3,4,245,254,3,5,245,254,3,6,255,255,3,7,254,245,3,8,245,254,4,4,244,0,4,5,244,0,4,6,254,240,4,7,255,0,4,8,244,0,4,9,244,0,5,6,239,255,5,7,240,0,6,7,240,0],"secondary":false},{"width":6,"bonus":100,"chr":"?","pixels":[1,1,209,255,2,1,239,255,2,2,209,0,2,5,177,255,2,6,191,255,2,8,182,252,2,9,219,255,3,1,207,255,3,2,246,110,3,4,175,255,3,6,177,0,3,7,192,0,3,9,207,113,3,10,219,0,4,2,245,214,4,3,241,245,4,4,158,217,4,5,177,3,5,3,206,0,5,4,232,0],"secondary":false},{"width":5,"bonus":80,"chr":"!","pixels":[2,1,243,255,2,2,245,254,2,3,245,254,2,4,245,254,2,5,245,254,2,6,245,254,2,8,199,255,2,9,241,253,3,2,244,0,3,3,244,0,3,4,244,0,3,5,244,0,3,6,244,0,3,7,244,0,3,9,206,41,3,10,239,0],"secondary":false},{"width":11,"bonus":365,"chr":"@","pixels":[1,4,219,255,1,5,255,255,1,6,251,255,1,7,252,254,1,8,191,252,2,2,187,255,2,3,186,254,2,5,222,26,2,6,255,28,2,7,251,34,2,8,254,137,2,9,250,243,3,2,175,253,3,3,194,29,3,4,234,195,3,5,253,255,3,6,251,255,3,7,232,252,3,9,199,172,3,10,249,165,4,1,209,255,4,3,229,192,4,4,161,242,4,5,184,23,4,6,253,1,4,7,252,88,4,8,251,219,4,10,241,238,4,11,161,0,5,1,237,255,5,2,209,1,5,3,242,252,5,4,174,10,5,8,239,246,5,9,215,2,5,10,241,253,5,11,225,0,6,1,229,255,6,2,239,17,6,3,238,255,6,4,241,43,6,7,155,255,6,9,232,9,6,10,220,255,6,11,239,0,7,1,154,255,7,2,243,142,7,3,189,249,7,4,254,245,7,5,245,254,7,6,245,254,7,7,238,250,7,8,197,141,7,10,160,250,7,11,220,0,8,2,240,231,8,3,214,201,8,4,204,91,8,5,245,43,8,6,246,49,8,7,249,105,8,8,252,226,8,11,157,0,9,3,236,137,9,4,239,221,9,5,241,249,9,6,222,248,9,7,185,233,9,9,224,0,10,5,207,0,10,6,235,0,10,7,216,0,10,8,169,0],"secondary":false},{"width":8,"bonus":185,"chr":"#","pixels":[1,4,208,255,1,7,239,255,1,8,164,78,2,4,231,255,2,5,239,185,2,6,211,255,2,7,251,255,2,8,249,168,3,2,179,255,3,4,234,244,3,5,235,44,3,6,175,6,3,7,252,242,3,8,252,0,3,9,164,0,4,3,179,0,4,4,233,229,4,5,229,50,4,7,248,255,4,8,250,178,4,9,213,255,5,2,153,255,5,3,199,255,5,4,245,255,5,5,240,182,5,7,248,252,5,8,249,38,5,9,175,2,5,10,213,0,6,3,157,18,6,4,245,217,6,5,246,0,6,6,171,0,6,7,247,247,6,8,245,0,7,5,208,0,7,8,240,0],"secondary":false},{"width":7,"bonus":180,"chr":"$","pixels":[1,2,245,255,1,3,253,255,1,4,155,242,1,8,205,249,2,1,205,255,2,3,247,62,2,4,255,235,2,5,181,114,2,8,243,251,2,9,208,44,3,0,243,255,3,1,254,255,3,2,252,247,3,3,248,251,3,4,249,254,3,5,254,252,3,6,247,252,3,7,245,254,3,8,254,255,3,9,254,245,4,1,252,212,4,2,254,26,4,3,244,0,4,4,246,46,4,5,254,234,4,6,252,70,4,7,249,120,4,8,252,196,4,9,254,0,4,10,244,0,5,2,217,54,5,6,252,228,5,7,218,240,5,9,194,0,6,7,225,0,6,8,205,0],"secondary":false},{"width":7,"bonus":80,"chr":"^","pixels":[1,5,213,255,2,2,160,255,2,3,197,255,2,6,214,0,3,1,217,255,3,2,203,241,3,3,173,53,3,4,197,0,4,2,228,84,4,3,238,198,4,4,194,242,5,4,197,57,5,5,227,174,5,6,228,241,6,6,163,31,6,7,216,0],"secondary":false},{"width":7,"bonus":30,"chr":"~","pixels":[2,5,235,255,2,6,155,22,3,6,246,142,4,6,246,244,5,6,154,238,5,7,235,0],"secondary":false},{"width":9,"bonus":225,"chr":"&","pixels":[1,6,237,255,1,7,252,254,1,8,231,253,2,2,253,255,2,3,227,253,2,5,217,255,2,7,238,2,2,8,253,106,2,9,250,209,3,1,235,255,3,3,253,55,3,4,254,246,3,5,162,185,3,6,218,0,3,9,247,250,3,10,205,0,4,1,233,255,4,2,241,77,4,4,189,231,4,5,254,222,4,6,178,161,4,9,228,254,4,10,242,0,5,2,252,232,5,3,196,225,5,5,179,38,5,6,249,216,5,7,201,201,5,8,175,255,5,9,153,231,5,10,228,0,6,3,230,0,6,4,173,0,6,7,253,247,6,8,253,251,6,9,183,36,7,5,187,255,7,6,239,255,7,7,155,224,7,8,252,173,7,9,254,212,8,6,191,18,8,7,239,0,8,9,218,167,8,10,211,0],"secondary":false},{"width":7,"bonus":90,"chr":"*","pixels":[1,2,253,255,2,2,208,250,2,3,254,74,2,4,214,254,3,0,219,255,3,1,193,255,3,2,223,255,3,3,250,236,3,5,213,0,4,1,224,39,4,2,237,195,4,3,243,170,4,4,252,226,5,2,245,253,5,3,184,18,5,4,185,89,5,5,232,78,6,3,243,0],"secondary":false},{"width":4,"bonus":115,"chr":"(","pixels":[1,2,205,255,1,3,249,255,1,4,255,255,1,5,248,254,1,6,255,255,1,7,248,254,1,8,203,254,2,0,225,255,2,1,160,228,2,2,170,111,2,3,211,33,2,4,249,3,2,5,255,0,2,6,247,4,2,7,255,29,2,8,249,77,2,9,232,159,2,10,241,240,2,11,170,233,3,0,160,7,3,1,226,0,3,11,238,110,3,12,156,0],"secondary":false},{"width":5,"bonus":110,"chr":")","pixels":[2,0,246,242,2,1,200,247,2,9,191,255,2,10,237,255,3,1,241,91,3,2,231,172,3,3,227,226,3,4,235,247,3,5,242,252,3,6,233,251,3,7,215,244,3,8,189,216,3,9,171,137,3,10,193,14,3,11,237,0,4,3,156,0,4,4,201,0,4,5,227,0,4,6,239,0,4,7,229,0,4,8,206,0,4,9,160,0],"secondary":false},{"width":5,"bonus":45,"chr":"_","pixels":[0,11,239,255,1,11,239,255,1,12,240,0,2,11,239,255,2,12,240,0,3,11,239,255,3,12,240,0,4,11,227,255,4,12,240,0],"secondary":false},{"width":4,"bonus":25,"chr":"-","pixels":[1,6,239,255,2,6,239,255,2,7,240,0,3,6,217,255,3,7,240,0],"secondary":true},{"width":7,"bonus":100,"chr":"=","pixels":[1,4,239,255,1,7,239,255,2,4,239,255,2,5,240,0,2,7,239,255,2,8,240,0,3,4,239,255,3,5,240,0,3,7,239,255,3,8,240,0,4,4,239,255,4,5,240,0,4,7,239,255,4,8,240,0,5,4,239,255,5,5,240,0,5,7,239,255,5,8,240,0,6,5,240,0,6,8,240,0],"secondary":false},{"width":4,"bonus":135,"chr":"[","pixels":[1,0,245,254,1,1,245,254,1,2,245,254,1,3,245,254,1,4,245,254,1,5,245,254,1,6,245,254,1,7,245,254,1,8,245,254,1,9,245,254,1,10,245,254,1,11,248,254,2,0,247,0,2,1,244,0,2,2,244,0,2,3,244,0,2,4,244,0,2,5,244,0,2,6,244,0,2,7,244,0,2,8,244,0,2,9,244,0,2,10,244,0,2,11,254,240,2,12,247,0,3,0,240,0,3,12,240,0],"secondary":false},{"width":4,"bonus":135,"chr":"]","pixels":[1,11,241,255,2,0,254,245,2,1,245,254,2,2,245,254,2,3,245,254,2,4,245,254,2,5,245,254,2,6,245,254,2,7,245,254,2,8,245,254,2,9,245,254,2,10,245,254,2,11,238,253,2,12,241,0,3,0,236,0,3,1,244,0,3,2,244,0,3,3,244,0,3,4,244,0,3,5,244,0,3,6,244,0,3,7,244,0,3,8,244,0,3,9,244,0,3,10,244,0,3,11,244,0,3,12,236,0],"secondary":false},{"width":5,"bonus":125,"chr":"{","pixels":[0,5,153,255,1,5,233,255,1,6,194,135,2,0,253,255,2,1,244,255,2,2,245,254,2,3,245,253,2,4,214,247,2,6,251,210,2,7,248,250,2,8,245,254,2,9,245,254,2,10,253,255,3,1,253,0,3,2,244,0,3,3,244,0,3,4,243,0,3,5,207,0,3,7,207,0,3,8,243,0,3,9,244,0,3,10,245,30,3,11,255,229,4,0,228,0,4,12,229,0],"secondary":false},{"width":5,"bonus":115,"chr":"}","pixels":[1,11,217,255,2,0,251,229,2,1,247,252,2,2,245,254,2,3,245,254,2,4,245,253,2,6,243,255,2,7,244,255,2,8,245,254,2,9,245,254,2,10,227,251,2,12,218,0,3,1,225,0,3,2,244,0,3,3,244,0,3,4,246,57,3,5,255,247,3,7,243,0,3,8,244,0,3,9,244,0,3,10,244,0,3,11,223,0,4,6,247,0],"secondary":false},{"width":4,"bonus":40,"chr":":","pixels":[1,3,215,255,1,4,175,255,1,8,175,255,1,9,213,255,2,4,227,86,2,5,176,0,2,9,206,120,2,10,214,0],"secondary":true},{"width":4,"bonus":45,"chr":";","pixels":[1,3,215,255,1,4,175,255,1,9,243,255,1,10,234,254,1,11,155,228,2,4,227,86,2,5,176,0,2,10,243,4,2,11,234,0],"secondary":true},{"width":6,"bonus":50,"chr":"\\"","pixels":[2,1,166,255,2,2,207,174,2,3,183,162,3,2,198,116,3,3,170,97,4,1,193,255,4,2,208,207,4,3,182,201,5,2,194,0,5,3,169,0],"secondary":true},{"width":4,"bonus":20,"chr":"\'","pixels":[2,1,166,255,2,2,207,174,2,3,183,162,3,2,166,0],"secondary":true},{"width":7,"bonus":80,"chr":"<","pixels":[1,6,154,255,2,5,195,255,2,6,234,226,2,7,165,44,3,4,166,255,3,6,218,113,3,7,234,158,4,4,190,255,4,5,166,0,4,7,233,240,4,8,155,37,5,3,191,255,5,5,190,0,5,8,238,147,6,4,191,0,6,8,179,163],"secondary":false},{"width":7,"bonus":80,"chr":">","pixels":[1,3,219,255,1,8,197,255,2,4,237,134,2,7,175,255,2,9,198,0,3,4,232,232,3,7,203,255,3,8,176,0,4,5,234,147,4,6,162,245,4,8,204,0,5,5,219,230,5,6,231,227,5,7,156,2,6,6,211,74,6,7,206,0],"secondary":false},{"width":5,"bonus":95,"chr":"\\\\","pixels":[1,0,231,240,1,1,231,251,1,2,167,255,2,0,154,0,2,1,220,27,2,2,237,91,2,3,218,172,2,4,228,234,2,5,237,251,2,6,174,254,3,5,212,20,3,6,240,83,3,7,219,163,3,8,226,228,3,9,239,251,3,10,182,255,4,9,205,15,4,10,240,74,4,11,219,153],"secondary":false},{"width":3,"bonus":20,"chr":".","pixels":[1,8,197,255,1,9,236,255,2,9,210,68,2,10,236,0],"secondary":true},{"width":3,"bonus":20,"chr":",","pixels":[1,9,255,255,1,10,204,247,2,10,255,0,2,11,198,0],"secondary":true},{"width":7,"bonus":125,"chr":"|","pixels":[3,0,245,254,3,1,245,254,3,2,245,254,3,3,245,254,3,4,245,254,3,5,245,254,3,6,245,254,3,7,245,254,3,8,245,254,3,9,245,254,3,10,245,254,3,11,245,254,4,0,244,0,4,1,244,0,4,2,244,0,4,3,244,0,4,4,244,0,4,5,244,0,4,6,244,0,4,7,244,0,4,8,244,0,4,9,244,0,4,10,244,0,4,11,244,0,4,12,244,0],"secondary":false}],"width":11,"spacewidth":3,"shadow":true,"height":14,"basey":9}');

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module doesn't tell about it's top-level declarations so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./src/fonts/chatbox/12pt.fontmeta.json");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});
;

/* ======================== runeappslib.js (runeapps helpers) ======================== */
floor = Math.floor;
round=Math.round;
ceil=Math.ceil;
PI=Math.PI;
PI2=2*Math.PI;
LOG10=Math.log(10);
lvl90=lvltoxp(90);
lvl99=lvltoxp(99);
lvl120=lvltoxp(120);
maxtotlvl=2595;
maxqp=378;
taskmaster={"att":75,"str":76,"ran":64,"mag":83,"def":70,"hpx":35,"pra":95,"sum":95,"dun":95,"agi":90,"thi":91,"sla":93,"hun":59,"smi":95,"cra":98,"fle":85,"her":94,"run":91,"coo":95,"con":60,"fir":92,"woo":80,"far":91,"fis":96,"min":81,"div":86,"inv":0,"arc":0,"nec":0};

skillnames=["tot","att","str","ran","mag","def","hpx","pra","sum","dun","agi","thi","sla","hun","smi","cra","fle","her","run","coo","con","fir","woo","far","fis","min","div","inv","arc","nec"];
fullskillnames=["Total","Attack","Strength","Ranged","Magic","Defence","Constitution","Prayer","Summoning","Dungeoneering","Agility","Thieving","Slayer","Hunter","Smithing","Crafting","Fletching","Herblore","Runecrafting","Cooking","Construction","Firemaking","Woodcutting","Farming","Fishing","Mining","Divination","Invention","Archeology","Necromancy"];
bossnames=["ban","arm","zam","sar","qbd","nex","kkx","kqx","kbd","tds","pho","cor","dks","jad","kil","bor","gla","skh","mol","clb","clm","clh","cle","cha","vor","ara"];
fullbossnames=["Bandos","Armadyl","Zamorak","Saradomin","Queen Black Dragon","Nex","Kalphite King","Kalphite Queen","King Black Dragon","Tormented Demon","Phoenix","Corpereal Beast","Dagannoth Kings","TzTok-Jad","Fight Kiln","Bork","Glacor","Skeletal Horror","Giant Mole","Easy Clue","Medium Clue","Hard Clue","Elite Clue","Chaos Elemental","Vorago","Araxxor"];
shortbossnames=["Band","Arma","Zam","Sara","QBD","Nex","KK","KQ","KBD","TDS","Phoen","Corp","DKS","Jad","Kiln","Bork","Glacor","Sk. H.","Mole","TT 1","TT 2","TT 3","TT 4","Chaos","Vor","Arax"];
medbossnames=["Bandos","Armadyl","Zamorak","Saradomin","QBD","Nex","Kal King","Kal Queen","KBD","TDS","Phoenix","Corp Beast","Dagg kings","TzTok-Jad","Fight Kiln","Bork","Glacor","Sk Horror","Giant Mole","Easy Clue","Med Clue","Hard Clue","1337 Clue","Chaos Ele","Vorago","Araxxor"];
minignames=["dom","cru","cas","baa","bad","bac","bah","mob","cnq","fog"];
fullminignames=["Dominion tower","The Crucible","Castle Wars","Barbarian Assault Attacker","Barbarian Assault Defender","Barbarian Assault Collecter","Barbarian Assault Healer","Mobilising Armies","Conquest","Fist of Guthix"];
medminignames=["D Tower","Crucible","C Wars","BA Att","BA Def","BA Col","BA heal","M Armies","Conquest","Fist of G"];
shortminignames=["Dom","Cruc","CW","BA a","BA d","BA c","BA h","Mob","Conq","FOG"];

monthnames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
fullmonthnames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
weekdaynames=["mon","tue","wed","thu","fri","sat","sun"];

trackables=["totlv","qpxam","rptsc","rptra"];//create array with all trackables
skillnames.forEach(function(c){trackables.push(c+"xp"); trackables.push(c+"ra");});
minignames.forEach(function(c){trackables.push(c+"sc"); trackables.push(c+"ra");});
bossnames.forEach(function(c){trackables.push(c+"kc"); trackables.push(c+"ra");});

mouseloc={x:-1,y:-1,dx:0,dy:0,sx:-1,sy:-1};
draghandler=false;

binchars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-";

clogcount=0;
window.onerror=reporterror;
reportederrors=[];
function reporterror(message,file,line,col,error){
	var body;
	if(reportederrors.length<2 && false){//disable this feature for now
		reportederrors.push(error);
		body="-AUTOMATED ERROR REPORT-\n";
		if(window.alt1){body+="Alt1 version: "+alt1.version+"\n";}
		body+=getbrowser()+" - "+navigator.userAgent+"\n\n";
		body+=message+"\n\n";
		body+=error.stack;
		dlpagepost("/submitbug.php",{body:body});
		qw("Automated error report sent");}
	else{
		qw("Error not reported.")
	}
}

window.addEventListener("load",function(){
	var a=getframeelement();
	var b=document.documentElement||document.body; 
	if((document.body.getAttribute("data-noscroll")=="" || document.body.getAttribute("data-noscroll")=="true") || (a && (a.getAttribute("data-noscroll")=="" || a.getAttribute("data-noscroll")=="true"))){
		document.addEventListener("scroll",function(){if(b.scrollLeft!=0){b.scrollLeft=0;}});
		b.addEventListener("scroll",function(){if(b.scrollLeft!=0){b.scrollLeft=0;}});}
});

storageallowed=true;
try{storageallowed=!!window.localStorage}catch(e){storageallowed=false;}

if(storageallowed){
	if(localStorage.timeoffset==undefined){localStorage.timeoffset="auto";}
}

function dlpage(url,func,errorfunc){
  var req;
  req=new XMLHttpRequest();
  if(func){
		req.onload=function(){func(req.responseText);}}
	if(errorfunc){
		req.onerror=function(){errorfunc();};}
  req.open("GET",url,true);
  req.send();
}

function dlpagepost(url,data,func,errorfunc){
	var req,post,a,b;
	if(window.XMLHttpRequest){req=new XMLHttpRequest();}
	if(func){req.onload=function(){func(req.responseText);}}
	if(errorfunc){req.onerror=errorfunc;}
	post="";
	b="";
	for (a in data) {
		var valstr;
		if (typeof data[a] == "object") { valstr = jsonEncode(data[a]); }
		else { valstr = data[a] + "";}
		post += b + encodeURIComponent(a) + "=" + encodeURIComponent(valstr);
		b = "&";
	}
	req.open("POST",url,true);
	req.setRequestHeader("Content-type","application/x-www-form-urlencoded");
	req.send(post);
}

function dlpagejson(url, obj, func, errorfunc) {
	var req = new XMLHttpRequest();
	req.onload = function () {
		var obj = jsonDecode(req.responseText);
		if (obj == null) {
			if (errorfunc) { errorfunc(); }
			return;
		}
		if (func) { func(obj); }
	}
	req.onerror = errorfunc;
	if (obj) {
		req.open("POST", url, true);
		req.setRequestHeader("Content-type", "application/json");
		req.send(jsonEncode(obj));
	} else {
		req.open("GET", url, true);
		req.send();
	}
}

function clog(a,b){
	clogcount++;
	if(clogcount==5000){console.log("WARNING more than 5000 logs. clog has been disabled to prevent crash."); debugger;}
	if(clogcount>5000){return;}
	if(typeof b!="undefined"){
		console.log(a,b);
		return b;}
	console.log(a);
	return a;
}

//i'm lazy ok? no1 will ever use the name qw and it singlehand
//clog doesn't give me the right line number
qw = console.log.bind(console);
qe = console.trace.bind(console);

function clogarray(array){
	var a,max,str,strl;
	max=Math.max.apply(null,array);
	strl=Math.ceil(max).toString().length;
	
	for(a=0; a<array.length; a++){
		str="";
		b=0;
		while(b<max){
			b+=max/150;
			if(b>array[a]){break;}
			str+="=";}
		clog(addzeros(a,3," ")+" - "+addzeros(Math.round(array[a]),strl," "),str);
	}
}

function divfill(id,content){
	var el=elid(id);
	if(el){el.innerHTML=content;}
}

function promptbox(title, options, buttons, func) {
	if (typeof options == "number") { options = { width: options }; }//legacy function, allow options to define width only
	options = applyobject({
		width: 400,
		measurewidth: 0,
		measureheight: 0,
		btnwidth: 200,
		style: "default",
		parent: null,
		closefunction: null,
		title: title,
		fadein: true,
		stylesheets: []
	}, options);

	//====== script functions object ======
	var functions;
	if (typeof func == "object") { functions = func; }//define functions object
	else if (func != undefined) { functions.cancel = func; }
	//list of all inputs with ids
	functions.inputs = {};
	//closes the promptbox
	functions.close = function () {
		if (els.closefunc) { els.closefunc(); }
		else {
			var remove = function () { try { els.root.remove(); } catch (e) { } };
			if (options.fadein) { els.root.style.opacity = 0; els.root.style.pointerEvents = "none"; setTimeout(remove, 1000); }
			else { remove(); }
		}
	}
	//run when close button is clicked, can be prevented by returning false on the "close" function
	functions.exit = function () { if (functions.runfunc("cancel") !== false) { functions.close(); } }
	//[depricated] gets the element with id
	functions.getid = function (id) { return els.root.ownerDocument.getElementById("promptboxid_" + id); }
	//runs a list of functions seperated by spaces
	functions.runfunc = function (funcstr, sender) {
		var funcs = funcstr.split(" ");
		var r = null;
		for (var a = 0; a < funcs.length; a++) {
			r = functions.runsingle(funcs[a]);
		}
		return r;
	};
	//runs a single function
	functions.runsingle = function (str,sender) {
		var parts = str.split("-");
		if (!functions[parts[0]]) { return null; }
		var data = functions.data();
		data.args = parts.slice(1);
		data.sender = sender;
		functions[parts[0]](data, els);
	};
	//returns all input values in an array
	functions.data = function () {
		var d = [];
		var b = els.root.getElementsByClassName("input");
		for (var c in b) {
			if (typeof b[c] != "object") { continue; }
			if (b[c].type == "checkbox") { d.push(b[c].checked); }
			if (b[c].type == "color") { d.push(b[c].value); }
			if (b[c].type == "text") { d.push(b[c].value); }
			if (b[c].tagName == "SELECT") { d.push(b[c].value); }
		}
		return d;
	}

	//====== generate content box ======
	var framefunc;
	if (typeof options.style == "function") { framefunc = options.style; }
	else if (options.style == "nis") { framefunc = promptbox_nis; }
	else if (options.style == "popup") { framefunc = promptbox_popup; }
	else { framefunc = promptbox_default; }
	var els = framefunc(options);

	//======= insert content ======
	var rootel = promptboxbuttons(options, buttons, functions);
	els.contentbox.appendChild(rootel);
	els.root.classList.add("measuring");
	document.body.appendChild(els.root);
	options.measurewidth = els.root.clientWidth;
	options.measureheight = els.root.clientHeight;

	//functions on content
	if (els.closebutton) { els.closebutton.onclick = functions.runfunc.bind(null, "exit"); }
	els.root.onchange = functions.runfunc.bind(null, "change");


	//====== insert into page ======
	if (els.insertfunc) {
		els.insertfunc(els, options, functions);
		els.root.classList.remove("measuring");
	}
	else {
		els.root.style.marginTop = (-options.measureheight / 2) + "px";
		els.root.style.marginLeft = (-options.measurewidth / 2) + "px";
		top.document.body.appendChild(els.root);
		els.root.classList.remove("measuring");
		els.root.style.opacity = 0;
		if (options.fadein) {
			setTimeout(function () { els.root.style.opacity = 1; }, 1);
		}
	}

	var obj = { els: els, functions: functions, options: options };
	return obj;
}

function promptbox2(options,buttons) {
	options = applyobject({
		width: 400,
		measurewidth: 0,
		measureheight: 0,
		style: "default",
		onclose: null,
		onchange: null,
		title: "",
		fadein: true,
		stylesheets: [],
		parent: document.body,
		v2: true//flag for the promptboxcontainer functions
	}, options);


	//====== generate content box ======
	var framefunc;
	if (typeof options.style == "function") { framefunc = options.style; }
	else if (options.style == "nis") { framefunc = promptbox_nis; }
	else if (options.style == "popup") { framefunc = promptbox_popup; }
	else if (options.style == "fakepopup") { framefunc = promptbox_fakepopup; }
	else { framefunc = promptbox_default; }
	var box = framefunc(options);

	box.close = function () {
		if (box.closefunc) { box.closefunc(); }
		else {
			var remove = function () { try { box.root.remove(); } catch (e) { } };
			if (options.fadein) { box.root.style.opacity = 0; box.root.style.pointerEvents = "none"; setTimeout(remove, 1000); }
			else { remove(); }
		}
	}

	//======= insert content ======
	var els = promptboxbuttons2(buttons);
	els.frame = box;
	box.contentbox.appendChild(els.frag);
	box.root.classList.add("measuring");
	options.parent.appendChild(box.root);
	options.measurewidth = box.root.clientWidth;
	options.measureheight = box.root.clientHeight;
	//====== functions =====
	var closeclicked = function () {
		if (!options.onclose || options.onclose() !== false) { box.close(); }
	}

	if (box.closebutton) { box.closebutton.onclick = closeclicked; }
	if (options.onchange) { box.root.onchange = options.onchange.b(); }

	//====== insert into page ======
	if (box.insertfunc) {
		box.insertfunc(box, options);
		box.root.classList.remove("measuring");
	}
	else {
		box.root.style.marginTop = (-options.measureheight / 2) + "px";
		box.root.style.marginLeft = (-options.measurewidth / 2) + "px";
		options.parent.appendChild(box.root);
		box.root.classList.remove("measuring");
		box.root.style.opacity = 0;
		if (options.fadein) {
			setTimeout(function () { box.root.style.opacity = 1; }, 1);
		}
	}

	return els;
}

function promptboxbuttons(options,buttons,functions) {
	var id;

	var frag = document.createDocumentFragment();
	for (b in buttons) {
		var but = buttons[b];
		if (but.id) { id = "promptboxid_" + but.id; }
		else { id = ""; }
		var width = but.width || options.btnwidth;

		if (but.type == "text") { frag.appendChild(elcreate("div", "promptboxtext", "width:" + (width - 10) + "px", { id: id }, but.title)); }
		if (but.type == "story") { frag.appendChild(elcreate("div", "promptboxstory", "width:" + (width - 10) + "px"), { id: id }, but.title); }
		if (but.type == "br") { frag.appendChild(elcreate("div", "promptboxbr", null, { id: id })); }
		if (but.type == "label") { frag.appendChild(elcreate("div", null, "display:none", { id: id, "data-label": but.value })); }
		if (but.type == "input") { frag.appendChild(elcreate("input", "sliminput promptboxinput input", "width:" + (width - 10) + "px", { id: id, type: "text", value: but.value || "" })); }
		if (but.type == "checkbox") {
			frag.appendChild(elcreate("label", "promptboxtext", "width:" + (width - 10) + "px", { id: id }, [
				elcreate("input", "input", null, applyobject({ type: "checkbox" }, but.value ? { checked: "" } : {})),
				"\xA0" + but.title
			]));
		}
		if (but.type == "button") {
			var el = elcreate("input", "sliminput promptboxbutton", "width:" + (width - 10) + "px", { id: id, type: "button", value: but.title });
			el.onclick = functions.runfunc.bind(null, but.func);
			frag.appendChild(el);
		}
		if (but.type == "color") { 
			var el = elcreate("input", "sliminput promptboxcolor input", "width:" + (width - 10) + "px", { id: id, type: "color" });
			el.value = but.value || "";//chrome doesnt update input correctly if done by attributes
			frag.appendChild(el);
		}
		if (but.type == "dropdown") {
			var el = elcreate("select", "sliminput promptboxdropdown input", "width:" + (width - 10) + "px", { id: id });
			for (var c in but.title) { el.appendChild(elcreate("option", null, null, applyobject({ value: but.title[c][0] }, (but.title[c][0] == but.value ? { selected: "" } : {})), but.title[c][1])); }
			frag.appendChild(el);
		}
	}
	return frag;
}

function csslength(l) {
	return typeof l == "number" ? l + "px" : l;
}

function promptboxbuttons2(buttons) {
	var frag = document.createDocumentFragment();
	var els = {};
	els.frag = frag;
	for (var a = 0; a < buttons.length; a++) {
		var button = buttons[a];
		var m = button.t.match(/^(\w+)(?:\/([\w-]+))?(?::([\w-]+))?$/);// "type/typearg:id"
		var type = m[1] || button.type, arg = m[2] || button.arg, id = m[3] || button.id;
		var el = null;
		var isinput = !!button.isinput || false;

		//css
		var style = button.style || "";
		if (button.flexwidth!=null) { style += "width:" + (100 * button.flexwidth) + "%;"; }
		if (button.flexheight!=null) { style += "height:" + (100 * button.flexheight) + "%;"; }
		if (button.height != null) { style += "height:" + csslength(button.height) + ";"; }
		if (button.width != null) { style += "width:" + csslength(button.width) + ";"; }

		//attributes
		var attr = {};
		if (style) { attr.style = style; }
		if (button.attr) { applyobject(attr, button.attr); }

		//===== input types ======
		if (type == "string" || type == "password") {
			if (type == "password") {
				el = eldiv("pb2-string pbs-password:input/password", attr);
			} else {
				el = eldiv("pb2-string:input/text", attr);
			}
			el.getValue = function () { return this.value; }.bind(el);
			el.setValue = function (v) { this.value = v; }.bind(el);
			isinput = true;
		}
		if (type == "file") {
			el = eldiv("pb2-text:input/file", attr);
			el.getValue = function () { return this.files[0]; }.bind(el);
			el.setValue = function () { this.value = ""; }.bind(el);//can only reset it
			isinput = true;
		}
		if (type == "number") {
			if (button.min != null) { attr.min = button.min; }
			if (button.max != null) { attr.max = button.max; }
			el = eldiv("pb2-number:input/text", attr);
			el.getValue = function () { return parseFloat(this.value); }.bind(el);
			el.setValue = function (v) { this.value = parseFloat(v); }.bind(el);
			isinput = true;
		}
		if (type == "int") {
			if (button.min != null) { attr.min = button.min; }
			if (button.max != null) { attr.max = button.max; }
			if (button.step != null) { attr.step = button.step; }
			el = eldiv("pb2-int:input/number", attr);
			el.getValue = function () { return parseInt(this.value); }.bind(el);
			el.setValue = function (v) { this.value = parseInt(v); }.bind(el);
			if (button.step == null) { el.addEventListener("change", function () { el.step = Math.max(1, Math.pow(10, Math.floor(Math.log10(Math.abs(el.value))) - 1)); }); }
			isinput = true;
		}
		if (type == "color"){
			el = eldiv("pb2-color:input/color", attr);
			el.getValue = function () {
				var m = this.value.match(/^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/);
				if (!m) { return [0, 0, 0] }
				else { return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)]; }
			}.bind(el);
			el.setValue = function (v) {
				this.value = "#" + addzeros(v[0].toString(16), 2) + addzeros(v[1].toString(16), 2) + addzeros(v[2].toString(16), 2);
			}.bind(el);
			isinput = true;
		}
		if (type == "bool") {
			var sub = eldiv(":input/checkbox");
			el = eldiv("pb2-bool", attr, [eldiv(":label", [sub, button.text])]);
			el.getValue = function () { return this.checked; }.bind(sub);
			el.setValue = function (v) { this.checked = !!v; }.bind(sub);
			isinput = true;
		}
		if (type == "dropdown") {
			el = eldiv("pb2-dropdown:select", attr);
			if (button.options) { el.appendChild(elselect(button.options, button.v)); }
			el.getValue = function () { return this.value }.bind(el);
			el.setValue = function (v) { this.value = v; }.bind(el);
			isinput = true;
		}
		if (type == "radio") {
			var uuid = "";
			var groupid = button.group || arg;
			if (!els[groupid]) {
				uuid = getuuid();
				els[groupid] = {
					els: {},
					uuid: uuid,
					getValue: function () { for (var a in this.els) { if (this.els[a].checked) { return this.els[a].value; } } return null; },
					setValue: function (v) { for (var a in this.els) { if (this.els[a].value == v) { this.els[a].checked = true; } } },
					onchange: null
				};
			}
			var groupobj = els[groupid];
			var sub = eldiv(":input/radio", { name: groupobj.uuid, value: button.v });
			el = eldiv("pb2-radio:label", attr, [sub, button.text]);
			els[groupid].els[id || getuuid()] = sub;
			sub.onchange = function (groupobj) { if (groupobj.onchange) { groupobj.onchange(groupobj.getValue()); } }.b(groupobj);
		}
		if (type == "slider") {
			var subs = {};
			el = eldiv("pb2-slide", [
				subs.label = eldiv("pb2-slide-title"),
				subs.bar = eldiv("pb2-slide-bar", [
					subs.node = eldiv("pb2-slide-node")
				])
			]);
			el.drawValue = function () {
				var v = this.subs.value;
				var str = "";
				var rounded = +v.toFixed(10);
				if (typeof this.subs.text == "string") { str = this.subs.text.replace(/%s/g, rounded); }
				if (typeof this.subs.text == "function") { str = this.subs.text(rounded); }
				this.subs.label.innerText = str;
				var barvalue = this.subs.snaps ? this.subs.snaps.indexOf(v) : v;
				this.subs.node.style.left = (barvalue - this.subs.min) / (this.subs.max - this.subs.min) * 100 + "%";
			}.bind(el);

			subs.el = el;
			if (button.snaps) {
				subs.snaps = button.snaps;
				subs.min = 0;
				subs.max = button.snaps.length - 1;
				subs.step = 1;
				subs.value = button.value;
			}
			else {
				subs.snaps = null;
				subs.min = (button.min != null ? button.min : 0);
				subs.step = (button.step != null ? button.step : 1);
				subs.max = floorx(button.max != null ? button.max : 100, subs.step);
				subs.value = subs.min;
			}
			subs.text = button.text;
			subs.oninput = button.oninput;
			subs.onchange = button.onchange;
			(function (subs) {
				var wnd = null;
				var mousemoved = function (e) {
					var rect = subs.bar.getBoundingClientRect();
					var steps = Math.round((subs.max - subs.min) / subs.step);
					var stepn = Math.round((e.clientX - rect.left) * steps / rect.width); 
					stepn = Math.max(0, Math.min(steps, stepn));
					var v = subs.min + stepn * subs.step;
					if (subs.snaps) { subs.value = subs.snaps[v]; }
					else { subs.value = v;}
					subs.el.drawValue();

					if (subs.oninput) { subs.oninput(subs.value, subs); }
				}
				var mouseup = function (e) {
					wnd.removeEventListener("mousemove", mousemoved);
					wnd.removeEventListener("mouseup", mouseup);
					if (subs.onchange) { subs.onchange(subs.value,subs); }
				}
				subs.bar.onmousedown = function (e) {
					e.preventDefault();
					wnd = subs.bar.ownerDocument.defaultView;
					wnd.addEventListener("mousemove", mousemoved);
					wnd.addEventListener("mouseup", mouseup);
				}
			})(subs);
			el.subs = subs;

			el.setValue = function (v) { this.subs.value = v; this.drawValue(); }.bind(el);
			el.getValue = function () { return this.subs.value }.bind(el);
			isinput = true;
		}

		//====== flat types ======
		if (type == "text") {
			el = eldiv("pb2-text", attr, [button.text]);
		}
		if (type == "br") {
			el = eldiv("pb2-br",attr);
		}
		if (type == "header") {
			el = eldiv("pb2-header", attr, [button.text]);
		}

		//====== structure types ======
		if (type == "h" || type == "v" || type == "subregion") {
			if (type == "h" || type == "v") {
				if (!button.sub && arg) { button.sub = buttons.splice(a + 1, arg.length); }
				if (arg) {
					var total = 0;
					for (var b = 0; b < arg.length; b++) { total += +arg[b]; }
					for (var b = 0; b < arg.length; b++) { button.sub[b][type == "h" ? "flexwidth" : "flexheight"] = +arg[b] / total; }
				}
				el = eldiv("pb2-flex-" + type, attr);
			}

			if (type == "subregion") {
				if (!button.sub && arg) { button.sub = buttons.splice(a + 1, +arg); }
				el = eldiv("pb2-subregion", attr);
				el.setLocked = function (v) { toggleclass(this, "locked", !!v) }.bind(el);
				if (button.locked) { toggleclass(el, "locked", true);}
			}

			//fix recursive call
			var sub = promptboxbuttons2(button.sub);
			el.appendChild(sub.frag);
			for (var b in sub) {
				if (b == "frag") { continue; }
				els[b] = sub[b];
			}
		}
		//====== other types =====
		if (type == "button") {
			attr.value = attr.value || button.text;
			el = eldiv("pb2-button:input/button", attr);
		}
		if (type == "custom") {
			el = button.dom;
			for (var b in attr) { el.setAttribute(b, attr[b]); }
		}
		if (type == "div") {
			el = eldiv(arg||"", attr, button.sub);
		}

		//===== events =====
		if (button.onclick) { el.onclick = button.onclick.b(); }
		if (button.onchange) { el.onchange = button.onchange.b(); }

		//general properties
		if (!el) { debugger;}
		if (isinput && button.v !== undefined) { el.setValue(button.v); }
		if (id) { els[id] = el; }
		frag.appendChild(el);
	}
	return els;
}

function promptboxinsert(box, node, buttons, func,after) {
	if (func != undefined) { applyobject(box.functions, func); }
	var frag=promptboxbuttons(box, buttons);
	if (after) { node.parentNode.insertBefore(frag, node.nextSibling);}
	else { node.parentNode.insertBefore(frag, node);}
	box.root.style.marginTop = (-box.clientHeight / 2) + "px";//center root now that we know the height
}

function promptbox_default(options) {
	//important els
	var els = { root: null, title: null, closebutton: null, contentbox: null, insertfunc: null, closefunc: null };
	els.root = elcreate("div", options.v2?"contentbox pb2 pb2_default":"contentbox promptbox promptbox_default", null, null, [
		elcreate("div", "contentboxhead", null, null, [
			elcreate("div", "carbonleft"),
			elcreate("div", "carbonmid contenttitle", null, null, [
				els.title = eldiv([options.title])
			]),
			elcreate("div", "carbontoal"),
			elcreate("div", "almid"),
			elcreate("div", "alright", null, null, [
				els.closebutton = elcreate("div", "closeboxbutton", "display:block; margin-right:10px;")
			])
		]),
		els.contentbox = elcreate("div", "contentboxinner")
	]);
	els.root.style.width = options.width + "px";

	return els;
}

function promptbox_popup(options) {
	options.fadein = false;

	var els = { root: null, title: null, closebutton: null, contentbox: null, insertfunc: null, closefunc: null, window: null };
	els.root = els.contentbox = elcreate("div", options.v2 ? "pb2 pb2_popup" : "promptbox promptbox_popup");
	els.root.style.width = options.width + "px";

	els.insertfunc = function (els, options) {
		var popid = "testpopup_" + Date.now();//"_blank";
		var wnd = window.open("", "promptbox" + popid, "width=" + options.measurewidth + ",height=" + options.measureheight);
		wnd.document.write("<!DOCTYPE html><head></head><body></body>");//required to get the doctype in there
		wnd.document.body.style.cssText = "margin:0px; padding:0px;";
		wnd.document.title = options.title;
		wnd.document.head.appendChild(elcreate("link", null, null, { href: absoluteUrl("/favicon.ico"), rel: "icon", type: "image/x-icon" }));
		options.stylesheets.push("/runeappslib.css");
		for (var a = 0; a < options.stylesheets.length; a++) {
			wnd.document.head.appendChild(elcreate("link", null, null, { href: absoluteUrl(options.stylesheets[a]), rel: "stylesheet", type: "text/css" }));
		}
		wnd.document.body.appendChild(els.root);
		if (window.alt1) { overrideselect(wnd);}
		if (!options.closefunction) { options.closefunction = wnd.close.bind(wnd); }
		window.addEventListener("beforeunload", wnd.close.bind(wnd));
		els.closefunc = wnd.close.bind(wnd);
		els.root.style.width = "100%";
		els.window = wnd;
	}

	return els;
}

function promptbox_nis(options) {
	var els = { root: null, title: null, closebutton: null, contentbox: null, insertfunc: null, closefunc: null };
	els.root = elcreate("div", options.v2 ? "pb2 pb2_nis nisborder" : "nisborder promptbox promptbox_nis", null, null, [
		elcreate("div", null, null, null, [
			els.closebutton = elcreate("div", "nisclosebutton", "position:absolute; top:4px; right:4px;"),
			els.title = eldiv({ style: "font-size:18px; padding-left:5px; margin-bottom:-3px;" }, [options.title]),
			elcreate("div", "nisseperator", "position:initial")
		]),
		els.contentbox = elcreate("div", null, "margin-top:3px;")
	]);
	els.root.style.width = options.width + "px";

	return els;
}

function promptbox_fakepopup(options) {
	var els = { root: null, title: null, closebutton: null, contentbox: null, insertfunc: null, closefunc: null };
	els.root = eldiv("pb2 pb2_fakepopup", [
		eldiv([
			els.closebutton = eldiv("pb2_fakepopup-exit"),
			els.title = eldiv("pb2_fakepopup-title", [options.title])
		]),
		els.contentbox = eldiv({ style: "margin:5px 2px 2px;" })
	]);
	els.root.style.width = options.width + "px";

	return els;
}

function floorx(a, b) { return Math.floor(a / b) * b; }

function roundx(a, b) { return Math.round(a / b) * b;}

function negmod(a,b){return ((a%b)+b)%b;}//when we need negative modulos and js % fails -> -3%2=-1, yea sure

function clearlocalstorage(pre){
  pre=pre||"";
  var a;
  for(a in localStorage){
    if(a.slice(0,pre.length)==pre){localStorage.removeItem(a);}}
}

function lvltoxp(lvl){
  var a,b;
	if(isNaN(lvl) || lvl>200){return 0;}
  b=0;
  for(a=1;a<lvl;a+=1){b+=floor(a+300*Math.pow(2,a/7));}
  return floor(b/4);
}

function xptolvl(xp,skill,capped){
  var a=0;
  while(xp>-1){a+=1; xp-=floor(a+300*Math.pow(2,a/7))/4;}
  return a;
}

var eliteskillxp=[0, 830, 1861, 2902, 3980, 5126, 6380, 7787, 9400, 11275, 13605, 16372, 19656, 23546, 28134, 33520, 39809, 47109, 55535, 65209, 77190, 90811, 106221, 123573, 143025, 164742, 188893, 215651, 245196, 277713, 316311, 358547, 404364, 454796, 509259, 568254, 632019, 700797, 774834, 854383, 946227, 1044569, 1149696, 1261903, 1381488, 1508756, 1644015, 1787581, 1939773, 2100917, 2283490, 2476369, 2679917, 2894505, 3120508, 3358307, 3608290, 3870846, 4146374, 4435275, 4758122, 5096111, 5449685, 5819299, 6205407, 6608473, 7028964, 7467354, 7924122, 8399751, 8925664, 9472665, 10041285, 10632061, 11245538, 11882262, 12542789, 13227679, 13937496, 14672812, 15478994, 16313404, 17176661, 18069395, 18992239, 19945833, 20930821, 21947856, 22997593, 24080695, 25259906, 26475754, 27728955, 29020233, 30350318, 31719944, 33129852, 34580790, 36073511, 37608773, 39270442, 40978509, 42733789, 44537107, 46389292, 48291180, 50243611, 52247435, 54303504, 56412678, 58575824, 60793812, 63067521, 65397835, 67785643, 70231841, 72737330, 75303019, 77929820, 80618654, 83370445, 86186124, 89066630, 92012904, 95025896, 98106559, 101255855, 104474750, 107764216, 111125230, 114558777, 118065845, 121647430, 125304532, 129038159, 132849323, 136739041, 140708338, 144758242, 148889790, 153104021, 157401983, 161784728, 166253312, 170808801, 175452262, 180184770, 185007406, 189921255, 194927409];
function smartxptolvl(xp,skill,capped){
	var lvl=1;
	if(skill=="tot"){qw("attempted to turn total xp into total level"); return -1;}
	if (xp < 0) { return -1;}
	//calc lvl
	if(skill=="inv"){
		//invention, use list for now
		for (lvl = 1; lvl < eliteskillxp.length; lvl++) {
			if (eliteskillxp[lvl] > xp) { break; }
		}
	}
	else{
		//normal skills
		lvl=xptolvl(xp);
	}
		
	//apply cap
	if (capped) {
		if (skill == "inv" || skill == "dun" || skill == "sla" || skill == "her" || skill == "far" || skill == "arc" || skill == "nec") { lvl = Math.min(120, lvl); }
		else if (skill == "fir" || skill == "fle" || skill == "min" || skill == "smi" || skill == "woo" || skill == "run") { lvl = Math.min(110, lvl); }
		else { lvl = Math.min(99, lvl); }
	}
	return lvl;
}

function smartlvltoxp(lvl, skill) {
	var xp=0;

	if (skill == "inv") {
		if (eliteskillxp.length > lvl - 1) { xp = eliteskillxp[lvl - 1]; }
		else { xp = 0; }
	}
	else {
		xp = lvltoxp(lvl);
	}
	return xp;
}

function addzeros(str,l,ch,after){
  str+="";
  if(str.length==l){return str;}
  if(str.length>l && !after){return str.slice(-l);}
  if(str.length>l && after){return str.slice(0,l);}
  if(str.length<l){while(str.length<l){str=(after?str:"")+(ch==undefined?"0":ch)+(after?"":str);} return str;}
}

function addspaces(str,l){
  str+="";
  if(str.length==l){return str;}  
  if(str.length>l){return str.slice(0,l);}
  if(str.length<l){while(str.length<l){str="0"+str;} return str;}
}

function escapehtml(str){
	str+="";
	return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;").replace(/\\/g, "&#92;");
}

function escapequotes(str) {
	str += "";
	return str.replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\\/g, "\\\\");
}

function applyobject(original, obj2) {
	if (obj2) { for (var a in obj2) { original[a] = obj2[a]; } }
	return original;
}

function balloonbox(text, box, buttons, closefunction) {
	var a, b, c, d, str, side, el, w, h, top, left, bottom, right, perpoffset;
	if (box) {
		el = (typeof box.el == "string" ? elid(box.el) : box.el) || false;
		w = box.w || 300;
		h = box.h || false;
		top = box.top || 0;
		bottom = box.bottom || 0;
		left = box.left || 0;
		right = box.right || 0;
		side = box.side || 0;
		perpoffset = box.perpoffset || 0;
		arrowoffset = box.arrowoffset || 0;
		offset = box.offset || 0;
	}
	else {
		w = 300;
		el = false;
	}

	a = document.createElement("div");
	a.id = "balloonbox";
	a.style.width = w + "px";
	if (h) { a.style.height = h + "px"; }
	str = "";
	str += "<div onclick='this.parentNode.cancel();' style='float:right; cursor:pointer; width:15px; height:15px; background:url(\"/imgs/exit.png\"); margin-left:5px;'></div>";
	str += text;
	if (buttons) {
		a.fun = {};
		str += "<div style='float:right;'>";
		for (c in buttons) {//[0text,1fun[,type]]
			str += "<div onclick='this.parentNode.parentNode.fun[" + c + "]();' style='' class='balloonboxbutton" + (buttons[c][2] == "next" ? " balloonboxnext" : "") + "'>" + (buttons[c][0]) + "</div>";
			if (buttons[c][1]) { (function (d) { a.fun[d] = function () { if (buttons[d][1](a) != false) { a.parentNode.removeChild(a); } }; })(c) }
			else { a.fun[c] = function () { a.parentNode.removeChild(a); } };
			if (buttons[c][2] == "cancel" && !closefunction) { closefunction = buttons[c][1]; }
		}//function with name cancel is also used for canceling if cancelcallback is undefined
		str += "</div>";
	}
	a.cancel = function () { if (!closefunction || closefunction() !== false) { a.parentNode.removeChild(a); } };
	a.style.position = "absolute";
	a.innerHTML = str;
	if (el) { el.ownerDocument.body.appendChild(a); }
	else { document.body.appendChild(a); };
	if (!h) { h = a.clientHeight - 20; }
	if (el) {//check if argument is DOM node, otherwise allow pos object
		a.style.position = (el.style.position == "fixed" ? "fixed" : "absolute");
		c = el.getBoundingClientRect();
		b = { top: c.top, left: c.left, bottom: c.bottom, right: c.right, width: c.width, height: c.height };
		if (a.style.position != "fixed") {
			b.top += window.pageYOffset;
			b.left += window.pageXOffset;
		}
		if (side == 0) {//below
			a.appendChild(str2node("<div style='position:absolute; top:-18px; left:" + (10 + arrowoffset - offset) + "px; background:url(\"/imgs/ballooncorner.png\") no-repeat 0px 0px; width:35px; height:18px;'></div>"));
			a.style.top = b.top + b.height + 10 - perpoffset + "px";
			a.style.left = b.left + offset + "px";
		}
		if (side == 1) {//right
			a.appendChild(str2node("<div style='position:absolute; top:" + (10 + arrowoffset - offset) + "px; left:-18px; background:url(\"/imgs/ballooncorner.png\") no-repeat 0px 0px; width:18px; height:35px;'></div>"));
			a.style.top = b.top + offset + "px";
			a.style.left = b.left + b.width - perpoffset + 10 + "px";
		}
		if (side == 2) {//above
			a.appendChild(str2node("<div style='position:absolute; bottom:-18px; left:" + (10 + arrowoffset - offset) + "px; background:url(\"/imgs/ballooncorner.png\") no-repeat 0px -17px; width:35px; height:18px;'></div>"));
			a.style.top = b.top - h + perpoffset - 30 + "px";
			a.style.left = b.left + offset + "px";
		}
		if (side == 3) {//left
			a.appendChild(str2node("<div style='position:absolute; top:" + (10 + arrowoffset - offset) + "px; right:-18px; background:url(\"/imgs/ballooncorner.png\") no-repeat -17px 0px; width:18px; height:35px;'></div>"));
			a.style.top = b.top + offset + "px";
			a.style.left = b.left - w + perpoffset - 30 + "px";
		}
	}
	else {
		a.style.position = "absolute";
		if (left) { a.style.left = left + "px"; }
		if (top) { a.style.top = top + "px"; }
		if (bottom) { a.style.bottom = bottom + "px"; }
		if (right) { a.style.right = right + "px"; }
	}
	a.style.height = h + "px";
	a.scrollIntoViewIfNeeded && a.scrollIntoViewIfNeeded();//pffft not standard yet...
	return a;
}

function spacednr(nr) {
	var a, b, r, neg;
	nr = Math.floor(nr);
	if (nr < 0) { neg = true; nr = -nr; } else { neg = false; }
	nr = "" + nr;
	r = "";
	b = nr.length - 1;
	for (a = 0; nr[b - a]; a += 1) { if (a % 3 == 0 && a != 0) { r = "," + r; } r = nr.slice(b - a, b - a + 1) + r; }
	return (neg ? "-" : "") + r;
}

function listdate(time){
	var d;
	if(storageallowed && localStorage.timeoffset!="auto"){
		d=new Date(time+localStorage.timeoffset*1000*60*60);
		return d.getUTCDate()+" "+monthnames[d.getUTCMonth()]+" "+d.getUTCFullYear();}
	else{
		d=new Date(time);
		return d.getDate()+" "+monthnames[d.getMonth()]+" "+d.getFullYear();}
}

function listtime(time){
	var d;
	if(storageallowed && localStorage.timeoffset!="auto"){
		d=new Date(time+localStorage.timeoffset*1000*60*60);
		return d.getUTCHours()+":"+addzeros(d.getUTCMinutes(),2);}
	else{
		d=new Date(time);
		return d.getHours()+":"+addzeros(d.getMinutes(),2);}
}

function shoutboxtime(time) {
	var d,now,r;
	d = new Date(time);
	now = new Date();
	yday = new Date();
	yday.setDate(yday.getDate() - 1);
	if (now - d < 1000 * 60 * 60) {
		r = timegap(now - d)+" ago";
	}
	else {
		if (d.getDate() == now.getDate() && d.getMonth() == now.getMonth() && d.getFullYear() == now.getFullYear()) { r = "Today"; }
		else if (d.getDate() == yday.getDate() && d.getMonth() == yday.getMonth() && d.getFullYear() == yday.getFullYear()) { r = "Yesterday"; }
		else { r = d.getDate() + " " + monthnames[d.getMonth()]; }
		r += ", ";
		r += addzeros(d.getHours(), 2) + ":" + addzeros(d.getMinutes(), 2);
	}
	return r;
}

function timeago(time){
	return timegap(Date.now()-time);
}

function timegap(milsec){
	milsec/=1000;
	milsec=Math.abs(milsec);
	if(milsec<2){return "one second"}
	if(milsec<60){return Math.floor(milsec)+" seconds";}
	if(milsec<2*60){return "one minute";}
	if(milsec<60*60){return Math.floor(milsec/60)+" minutes";}
	if(milsec<2*60*60){return "one hour"}
	if(milsec<24*60*60){return Math.floor(milsec/60/60)+" hours";}
	if(milsec<2*24*60*60){return "one day";}
	if(milsec<31*24*60*60){return Math.floor(milsec/24/60/60)+" days";}
	if(milsec<2*31*24*60*60){return "one month";}
	if(milsec<365*24*60*60){return Math.floor(milsec/31/24/60/60)+" months";}
	if(milsec<2*365*24*60*60){return "one year";}
	return Math.floor(milsec/365/24/60/60)+" years";
}

function lowname(name, validate, keeplook) {
	name = name.replace(/\+/g, " ");
	name = name.replace(/\%20/g, " ");
	name = name.replace(/[^\w \-]/g, "");
	if (!keeplook) { name = name.replace(/[ _\-]/g, "_").toLowerCase(); }
	if (validate) {
		name = name.replace(/^[ _\-]+/, "");//cut down whitespace at start
		name = name.replace(/[ _\-]+$/, "");//cut down whitespace at end
		name = name.replace(/[ _\-]{2,}/, function (a) { return "__________".slice(0, a.length); });//replace more than one whitespace with _'s
		if (name.length > 12 || name == "") { return ""; }
	}
	return name;
}

function elq(query){
  return document.querySelector(query);
}
  
function elqa(query){
	return document.querySelectorAll(query);
}
  
function elid(id, sub) {
	if (sub) { return id.ownerDocument.getElementById(sub); }
	else { return document.getElementById(id); }
}
	
function elcl(classname,opt){
	if(opt!=undefined){return classname.getElementsByClassName(opt);}
	else{return document.getElementsByClassName(classname);}
}

function checkaccess(frame){
	var e;
	try{
		e=frame.contentWindow||frame.window;
		if(e.denyaccess){return false;}//allow frame to deny acces
		e.document;
		return e;
	}catch(e){
		return false;}
}

function getframeelement(){
	var e;
	try{return frameElement||false;}
	catch(e){return false;}
}

function htmlentities(str) {
	str+="";
	return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function smallu(nr, gp) {
	var a, sign;
	if (isNaN(nr)) { return "-"; }
	nr = Math.round(nr);
	if (nr < 0) { sign = "-"; nr = -nr; } else { sign = ""; }
	if (nr >= 1000000000000000) { return sign + "quite a bit" }
	if (nr % 1) {
		if (nr < 100) { return sign + (nr + "00").slice(0, 4); }
		nr = Math.floor(nr);
	}
	nr += "";
	a = nr;
	if (nr.length <= 3) { return sign + nr + (gp ? "gp" : ""); }
	if (nr.length == 4) { return sign + nr.slice(0, 1) + "," + nr.slice(1, 4) + (gp ? "gp" : ""); }
	if (nr.length % 3 != 0) { nr = nr.slice(0, nr.length % 3) + "." + nr.slice(nr.length % 3, 3); }
	else { nr = nr.slice(0, 3); }
	if (a.length <= 6) { return sign + nr + "k" }
	if (a.length <= 9) { return sign + nr + "m" }
	if (a.length <= 12) { return sign + nr + "b" }
	if (a.length <= 15) { return sign + nr + "t" }
}

function startcaps(s){
	return s.charAt(0).toUpperCase()+s.slice(1);
}

function surfixnumber(nr){
	if(nr%10==1 && nr!=11){return nr+"st";}
	if(nr%10==2 && nr!=12){return nr+"nd";}
	if(nr%10==3 && nr!=13){return nr+"rd";}
	return nr+"th";
}

function nicetime(time){
	if(time<0){return "--:--";}
	return (time>=1000*60*60?Math.floor(time/1000/60/60)+":":"")+addzeros(Math.floor(time/1000/60)%60,2)+":"+addzeros(Math.floor(time/1000)%60,2);
}

function rgb(r,g,b){
	return (r<<16)+(g<<8)+b;
}

function coltohex(col,g,b){
	if(g!=undefined && b!=undefined){col=rgb(col,g,b);}//allow rgb input
	return "#"+addzeros(col.toString(16),6);
}

function fillarray(l, val) {
	var a, r;
	r = new Array(l);
	for (a = 0; a < l; a += 1) { r[a] = val; }
	return r;
}

function str2node(str){
	var a;
	a=document.createElement("div");
	a.innerHTML=str;
	return a.firstChild;
}

function newdraghandler2(mousedownevent, movefunc, endfunc, mindist) {
	var locked = mindist != undefined;
	var mouseloc;

	var clientdx = mousedownevent.clientX - mousedownevent.screenX;
	var clientdy = mousedownevent.clientY - mousedownevent.screenY;

	//TODO screenX approach breaks when zoomed or clientx is required
	var x = mousedownevent.screenX + clientdx;
	var y = mousedownevent.screenY + clientdy;
	var init = function() { mouseloc = { x: x, y: y, dx: 0, dy: 0, sx: x, sy: y, end: false }; }
	init(mousedownevent);

	var moved = function (e, end) {
		var x = e.screenX + clientdx;
		var y = e.screenY + clientdy;
		var dx = x - mouseloc.x;
		var dy = y - mouseloc.y;
		if (locked && Math.abs(dx) + Math.abs(dy) >= mindist) {
			locked = false;
		}
		if (!locked) {
			mouseloc.end = end;
			mouseloc.dx = dx;
			mouseloc.dy = dy;
			mouseloc.x = x;
			mouseloc.y = y;
			movefunc && movefunc(mouseloc, false);
			end && endfunc && endfunc(mouseloc, true);
		}
	}


	var mousemove = function(e) {
		if (e.touches) {
			e = e.touches[0];}
		moved(e, false);
	};
	var mouseup = function (e) {
		if (e.touches) {
			e = e.touches[0];
		}
		if(e){moved(e, true);}
		for (var a in allframes) {
			var frame = allframes[a];
			frame.removeEventListener("mousemove", mousemove);
			frame.removeEventListener("mouseup", mouseup);
			frame.removeEventListener("touchmove", mousemove);
			frame.removeEventListener("touchend", mouseup);
		}
	}

	//damn this is a mess, other frames consume the event so add handlers to every frame
	//currently still break when hovering over frame which arent parents of the current one
	//EDIT: THIS IS MADNESS
	var allframes = [];
	var recurframe= function(frame) {
		if (allframes.indexOf(frame) != -1) {
			return;
		}
		try {
			var qq = frame.document;
		} catch (e) {
			return;
		}
		allframes.push(frame);
		for (var a = 0; a < frame.frames.length; a++) {
			recurframe(frame.frames[a]);
		}
	}
	recurframe(top);
	recurframe(window);
	for (var a in allframes) {
		var frame = allframes[a];
		frame.addEventListener("mousemove", mousemove);
		frame.addEventListener("mouseup", mouseup);
		frame.addEventListener("touchmove", mousemove);
		frame.addEventListener("touchend", mouseup);
	}
}

function sum(list) {
	var a, b;
	b = 0;
	for (a in list) { b += +list[a]; }
	return b;
}

function buffertoimage(buffer, size) {
	var a, b, ctx, w, h, ox, oy;
	if (size) {
		w = size.width;
		h = size.height;
		ox = -size.x;
		oy = -size.y;
	}
	if (!w) { w = buffer.width; }
	if (!h) { h = buffer.height; }
	if (!ox) { ox = 0; }
	if (!oy) { oy = 0; }
	a = document.createElement("canvas");
	a.width = w;
	a.height = h;
	ctx = a.getContext("2d");
	ctx.putImageData(buffer, ox, oy);
	return a;
}

function imagetobuffer(img, x, y, w, h) {
	var a, b, c, d;
	if (!x) { x = 0; }
	if (!y) { y = 0; }
	if (!w) { w = img.width - x; }
	if (!h) { h = img.height - y; }
	a = document.createElement("canvas");
	a.width = w;
	a.height = h;
	a = a.getContext("2d");
	a.drawImage(img, -x, -y);
	return a.getImageData(0, 0, w, h);
}

function numbertosigned(number) {
	if (number < 0) { return number.toString(); }
	else { return "+" + number; }
}

function toggleclass(el, classname, state) {
	if (typeof el == "string") { el = elid(el); }
	if (state == undefined) { state = !el.classList.contains(classname); }
	if (state) { el.classList.add(classname); }
	else { el.classList.remove(classname); }
	return state;
}

function loadyql(query,success,fail){//i love you yahoo =D
	dlpage("https://query.yahooapis.com/v1/public/yql?q="+encodeURIComponent(query)+"&format=json",function(t){var a=false; try{t=JSON.parse(t); a=true;}catch(e){fail();} if(a){success(t);}},fail);
}

function imgcompare(data1, data2, x, y, max) {
	var a, b, diff, pdiff, endx, endy;
	if (!x) { x = 0; }
	if (!y) { y = 0; }
	if (max == undefined) { max = false; }
	endx = Math.min(data1.width, data2.width + x);
	endy = Math.min(data1.height, data2.height + y);
	if (max) { max *= (endx - x) * (endy - y); }
	diff = 0;
	for (a = x; a < endx; a += 1) {
		for (b = y; b < endy; b += 1) {
			pdiff = 0;
			pdiff += Math.abs(data1.data[4 * a + 4 * b * data1.width] - data2.data[4 * (a - x) + 4 * (b - y) * data2.width]);
			pdiff += Math.abs(data1.data[4 * a + 4 * b * data1.width + 1] - data2.data[4 * (a - x) + 4 * (b - y) * data2.width + 1]);
			pdiff += Math.abs(data1.data[4 * a + 4 * b * data1.width + 2] - data2.data[4 * (a - x) + 4 * (b - y) * data2.width + 2]);
			pdiff *= data2.data[4 * (a - x) + 4 * (b - y) * data2.width + 3] / 255;
			diff += pdiff;
			if (max && diff > max) { return false; }
		}
	}
	if (max && diff > max) { return false; }
	if (max) { return true; }
	else { return diff / ((endx - x) * (endy - y)); }
}

function coldiff(r1, g1, b1, r2, g2, b2) {//compare color
	var r3, g3, b3;
	r3 = Math.abs(r1 - r2);
	g3 = Math.abs(g1 - g2);
	b3 = Math.abs(b1 - b2);
	return r3 + g3 + b3;
}

//========== advanced math ==========

function vmpr(v,m){//vector-matrix product
	var a,b,c,r,vl;
	r=[];
	vl=v.length;
	for(a=0; a<vl; a++){
		r[a]=0;
		for(b=0; b*vl<m.length; b++){
			r[a]+=v[b]*m[a+b*vl];
		}
	}
	return r;
}

function mmpr(m1,m2){
	var a,b,c,d,size,r;
	size=Math.sqrt(m1.length);
	r=[];
	for(b=0; b<size; b++){
		for(a=0; a<size; a++){
			r[a+size*b]=0;
			for(c=0; c<size; c++){
				r[a+size*b]+=m1[c+size*b]*m2[a+size*c];
			}
		}
	}
	return r;
}

function vsum(v1,v2){
	var a,r;
	r=[];
	for(a in v1){
		r[a]=v1[a]+v2[a];
	}
	return r;
}

function mvread(m,v){
	var a;
	for(a in v){m=m[v[a]];}
	return m;
}

function imgtoctx(img){
	var a,b,c;
	a=document.createElement("canvas");
	b=a.getContext("2d");
	a.width=img.width;
	a.height=img.height;
	b.drawImage(img,0,0);
	return b;
}

function imgtocnv(img){//required to use cnv.toDataURL
	var a,b,c;
	a=document.createElement("canvas");
	b=a.getContext("2d");
	a.width=img.width;
	a.height=img.height;
	b.drawImage(img,0,0);
	return a;
}

function rgbtohsl(r,g,b){
	var mx,mn,cr,h,s,l;
	
	if(typeof r=="object"){b=r[2]; g=r[1]; r=r[0];}
	
	r/=256;
	g/=256;
	b/=256;
	
	mx=Math.max(r,g,b);
	mn=Math.min(r,g,b);
	cr=mx-mn;
	
	s=cr;
	
	l=0.5*(mx+mn);
	if(cr==0){var h=0;}
	else{
		if(mx==r){h=(6+(g-b)/cr)%6;}
		if(mx==g){h=(b-r)/cr+2;}
		if(mx==b){h=(r-g)/cr+4;}}
		
	return [Math.round(h/6*255),Math.round(s*255),Math.round(l*255)];
}

function startbarslide(e,bar, cb, cbdone) {
	var bar, barpos, callback, node, title;
	
	title=bar;
	while (title = title.previousSibling) {
		if (title.classList) {
			if (!title.classList.contains("slidetitle")) { title = false; }
			break;
		}
	}
	node = bar.children; if (node) { node = node[0]; }

	barpos = bar.getBoundingClientRect();
	callback = function (pos) {
		var val, a, b;
		val = (pos.x - barpos.left) / barpos.width;
		if (val > 1) { val = 1; }
		if (val < 0) { val = 0; }
		if (cb) { b = cb(val, bar, title); }
		if (b != undefined) { val = b; }
		if (node && b !== false) { node.style.left = val * 100 + "%"; }
	}
	newdraghandler2(e, callback, cbdone);
}

function getbrowser(){
	//copy paste browser detector - here be dragons
	var ua = navigator.userAgent;
	var tem;
	var M= ua.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];
	if(/trident/i.test(M[1])){
		tem=  /\brv[ :]+(\d+)/g.exec(ua) || [];
		return 'IE '+(tem[1] || '');
	}
	if(M[1]=== 'Chrome'){
		tem= ua.match(/\bOPR\/(\d+)/)
		if(tem!= null) return 'Opera '+tem[1];
	}
	M = M[2] ? [M[1], M[2]] : [navigator.appName, navigator.appVersion, '-?'];
	if((tem= ua.match(/version\/(\d+)/i))!= null) M.splice(1, 1, tem[1]);
	return M.join(' ');
}

currentzoomedimg = false;
currentzoomedlist = [];
currentzoomedindex = false;
function zoomimg(origin,imglist,index) {
	var a, w, h, l, t, r, bounds, str, zoomouter, elimg, newouter, imgsrc, imgtitle, imgdescr;
	exitimgzoom();
	
	if (imglist && index == undefined) {
		a = origin.getAttribute("src");
		for (b in imglist) { if (a == imglist[b].src) { index = +b; break; } }
	}
	if (imglist) {
		imgtitle = imglist[index].title;
		imgdescr = imglist[index].descr;
	}

	if (origin instanceof HTMLElement) {
		w = origin.naturalWidth;
		h = origin.naturalHeight;
		currentzoomedimg = origin;
		imgsrc = origin.src;
	}
	else {
		w = imglist[index].width;
		h = imglist[index].height;
		imgsrc = imglist[index].src;
	}

	if (imglist) {
		currentzoomedlist = imglist;
		currentzoomedindex = index;
	}

	//calculate starting bounds
	bounds = origin.getBoundingClientRect && origin.getBoundingClientRect();
	if (!bounds) {
		if (origin == "right") { bounds = { left: -w / 2, top: window.innerHeight / 2 - h / 4, width: w / 2, height: h / 2 }; }
		else { bounds = { left: window.innerWidth, top: window.innerHeight / 2 - h / 4, width: w / 2, height: h / 2 }; }
	}
	//calculate zoomed size
	a = Math.min(window.innerWidth / w, window.innerHeight / h) * 0.8;
	if (a < 1) { w *= a; h *= a; }
	l = (window.innerWidth - w) / 2;
	t = (window.innerHeight - h) / 2;

	//create/find outer element
	if (r = elid("zoomedimgouter")) { newouter = false; }
	else {
		newouter = true;
		r = document.createElement("div");
		r.id = "zoomedimgouter";
		r.addEventListener("click", function () { exitimgzoom(); });
		document.body.appendChild(r);
		r.style.background = "rgba(0,0,0,0)";
	}

	//create other stuff
	if (newouter) {
		str = "";
		str += "<div id='zoomedimgtitle'></div>";
		str += "<div id='zoomedimgdescr'></div>";
		if (imglist) {
			str += "<div id='zoomedimgleft'></div>";
			str += "<div id='zoomedimgright'></div>";
		}
		r.innerHTML = str;
		if (imglist) {
			elid("zoomedimgright").addEventListener("click", function (e) { zoomimgshift(1); e.stopPropagation(); });
			elid("zoomedimgleft").addEventListener("click", function (e) { zoomimgshift(-1); e.stopPropagation(); });
		}
	}
	if (a = elid("zoomedimgright")) {
		a.style.left = (l + w - w / 4) + "px"; a.style.top = t + "px"; a.style.height = h + "px"; a.style.width = w / 4 + "px";
		a.style.display = "none";
	}
	if (a = elid("zoomedimgleft")) {
		a.style.left = l + "px"; a.style.top = t + "px"; a.style.height = h + "px"; a.style.width = w / 4 + "px";
		a.style.display = "none";
	}
	elid("zoomedimgtitle").innerHTML = imgtitle || "";
	elid("zoomedimgtitle").style.display = "none";
	elid("zoomedimgtitle").style.opacity = 0;
	elid("zoomedimgtitle").style.left = l + "px";
	elid("zoomedimgtitle").style.width = w + "px";
	elid("zoomedimgtitle").style.top = t + "px";

	elid("zoomedimgdescr").innerHTML = imgdescr || "";
	elid("zoomedimgdescr").style.display = "none";
	elid("zoomedimgdescr").style.opacity = 0;
	elid("zoomedimgdescr").style.left = l + "px";
	elid("zoomedimgdescr").style.width = w + "px";
	elid("zoomedimgdescr").style.top = (t + h) + "px";


	//create img element
	elimg = document.createElement("img");
	r.appendChild(elimg);
	elimg.outerHTML = "<img class='zoomedimg' id='zoomedimg' style='width:" + bounds.width + "px; height:" + bounds.height + "px; left:" + bounds.left + "px; top:" + bounds.top + "px;' src='" + imgsrc + "'/>";
	
	setTimeout(function () {
		elid("zoomedimgouter").style.background = "rgba(0,0,0,0.5)";
		var el = elid("zoomedimg");
		el.style.left = l + "px";
		el.style.top = t + "px";
		el.style.width = w + "px";
		el.style.height = h + "px";
	}, 20);
	setTimeout(function () {
		if (imgtitle) { elid("zoomedimgtitle").style.display = "block"; }
		if (imgdescr) { elid("zoomedimgdescr").style.display = "block"; }
		if (a = elid("zoomedimgleft")) { a.style.display = "block"; }
		if (a = elid("zoomedimgright")) { a.style.display = "block"; }
	}, 500);
	setTimeout(function () {
		elid("zoomedimgtitle").style.opacity = 1;
		elid("zoomedimgdescr").style.opacity = 1;
	}, 520);
}

function zoomimgshift(dif) {
	var a, b, el, i, newi;
	i = currentzoomedindex;
	if (i === false) { return; }

	newi = negmod(i + dif, currentzoomedlist.length);

	exitimgzoom((dif < 0? "left" : "right"));
	zoomimg((dif > 0 ? "left" : "right"), currentzoomedlist, newi);
}

function exitimgzoom(dir) {
	var a,b,outer, el, originalbounds, bounds;
	if (!elid("zoomedimg")) { return; }

	el = elid("zoomedimg");
	el.id = "zoomedoldimg";
	originalbounds = !dir && currentzoomedimg && currentzoomedimg.getBoundingClientRect && currentzoomedimg.getBoundingClientRect();

	//determine end positions
	bounds = el.getBoundingClientRect();
	if (originalbounds) {
		el.style.left = originalbounds.left + "px";
		el.style.top = originalbounds.top + "px";
		el.style.width = originalbounds.width + "px";
		el.style.height = originalbounds.height + "px";
	}
	else {
		el.style.height = bounds.height / 2 + "px";
		el.style.width = bounds.width / 2 + "px";
		el.style.top = (bounds.top + bounds.height / 4) + "px";
		if (dir == "left") {
			el.style.left = window.innerWidth + "px";
		}
		else {
			el.style.left = -bounds.width + "px";
		}
	}
	//hide interfaces
	if (a = elid("zoomedimgright")) { a.style.display = "none"; }
	if (a = elid("zoomedimgleft")) { a.style.display = "none"; }
	elid("zoomedimgtitle").style.display = "none";
	elid("zoomedimgtitle").style.opacity = 0;
	elid("zoomedimgdescr").style.display = "none";
	elid("zoomedimgdescr").style.opacity = 0;

	//image zoom ended if no dir given
	if (!dir) {
		elid("zoomedimgouter").style.background = "rgba(0,0,0,0)";
		setTimeout(function () { elid("zoomedimgouter").parentNode.removeChild(elid("zoomedimgouter")); }, 500);
	}
	else {
		setTimeout(function () { elid("zoomedoldimg").parentNode.removeChild(elid("zoomedoldimg")); }, 500);
	}
	currentzoomedimg = false;
}


overrideselected=false;
function overrideselect(frame) {
	if (!frame) { frame = window;}
	if(frame.overrideselected){return;}
	
	overrideselected=function(e){
		var func,names,values,subs;
		
		//remove old fake select if clicked outside of it
		if(frame.document.getElementById("selectoverlay") && !e.target.classList.contains("selectoverlayoption") && !e.target.classList.contains("selectoverlayinner")){frame.document.getElementById("selectoverlay").removeme();}
		
		//done if target is not select
		if(e.target.tagName!="SELECT"){return;}
		
		//build arrays
		subs=e.target.children;
		names=[];
		values=[];
		for(a=0; a<subs.length; a++){
			names[a]=subs[a].innerHTML;
			values[a]=subs[a].value;
		}
		
		func=function(val){
			e.target.value=val;
			e.target.onchange && e.target.onchange();
			e.target.onclick && e.target.onclick();
		}
		
		var el = modalDropdown(func, names, values);
		frame.document.body.appendChild(el);
		e.preventDefault();
	}
	
	frame.document.addEventListener("mousedown",overrideselected);
}

function modalDropdown(func, names, values, selected) {
	var a,b,c,str,el;

	//remove old fake select
	if(elid("selectoverlay")){elid("selectoverlay").removeme();}
	
	el=document.createElement("div");
	el.id="selectoverlay";
	el.removeme=function(){el.parentNode.removeChild(el);}
	el.select=function(elcl){
		var val=elcl.getAttribute("data-value");
		el.removeme();
		func && func(val);}
	
	str="<div class='selectoverlayinner'>";
	for(a=0; a<names.length; a++){
		str+="<div class='selectoverlayoption"+(values[a]==selected?" isselected":"")+"' data-value='"+values[a]+"' onclick='this.parentNode.parentNode.select(this);'>"+names[a]+"</div>";}
	str+="</div>"
	el.innerHTML = str;
	return el;
}
function showModalDropdown(func,names,values,selected) {
	var el = modalDropdown(func, names, values, selected);
	document.body.appendChild(el);
	return el;
}

function unoverrideselect(){
	document.removeEventListener("mousedown",overrideselected);
}

function simplecopy(str){
	var outel;
	
	outel=document.createElement("textarea");
	outel.style.zIndex=1000000;
	outel.style.position = "fixed";
	outel.style.left = "10px";
	outel.style.top = "10px";
	outel.innerText=str;
	outel.selectionStart=0;
	outel.selectionEnd=100000000;
	outel.onkeyup=function(e){if(e.keyCode==67){outel.parentElement.removeChild(outel);}}
	document.body.appendChild(outel);
	outel.focus();
}

function postpage(path,params){
	var form = document.createElement("form");
	form.setAttribute("method", "post");
	form.setAttribute("action", path);

	for(var key in params) {
		if(!params.hasOwnProperty(key)){continue;}
		var hiddenField = document.createElement("input");
		hiddenField.setAttribute("type", "hidden");
		hiddenField.setAttribute("name", key);
		hiddenField.setAttribute("value", params[key]);
		form.appendChild(hiddenField);
	}

	document.body.appendChild(form);
	form.submit();
}

function arglist(frame) {
	var r;
	r = {};
	if(!frame){frame=window;}
	frame.document.location.search.replace(/(?:\?|&)(\w+)(?:=([\w:\.%\/-]*))?(?=$|&)/g, function (a, b, c) { r[b] = c || true; });
	return r;
}

function buildquery(args) {
	var a,b,r;
	r="";
	for (a in args) {
		if (r == "") { r += "?"; }
		else { r += "&"; }
		r += encodeURIComponent(a);
		r += "=";
		r += encodeURIComponent(args[a]);
	}
	return r;
}

function makegraph(el, vals, times, opts) {
	var a, b, c, d, tmin, tmax, vmin, vmax, line, points, hscale, vscale, x, y, size, getx, gety, regions, rline, rdots, rhover, str, startx, starty;
	//fix default options
	if (!opts) { opts = {};}
	opts = applyobject({ title: false, line: true, points: false, hscale: false, vscale: false, hover: false, combinedinput: false }, opts);

	//allow skipping time input
	if (opts.combinedinput) {
		var temp = vals;
		vals = []; times = [];
		for (var a = 0; a * 2 + 1 < temp.length; a++) { vals[a] = temp[a * 2 + 1]; times[a] = temp[a * 2]; }
	}
	if (!times) {
		times = []; for (a = 0; a < vals.length; a++) { times[a] = a; }
	}
	if (times.length != vals.length) { return; }

	//get size
	if (opts.size) {
		size = opts.size;
	}
	else {
		size = el.getBoundingClientRect();
		if (size.height == 0) { return; }//display:none
	}

	//get bounds
	vmin = Infinity;
	vmax = -Infinity;
	for (a = 0; a < vals.length; a++) {
		if (vals[a] > vmax) { vmax = vals[a]; }
		if (vals[a] < vmin) { vmin = vals[a]; }
	}
	if (vmax == vmin) { vmin--; vmax++; }
	tmin = times[0];
	tmax = times[times.length - 1];
	if (tmax == tmin) { tmin--; tmax++; }

	//define coord space
	if (opts.vscale) { startx = 20 } else { startx = 20; }
	if (opts.hscale) { starty = 40 } else { starty = 10; }
	getx = function (v) { return (v - tmin) / (tmax - tmin) * (size.width - startx) + 10; }
	gety = function (v) { return (1 - (v - vmin) / (vmax - vmin)) * (size.height - starty) + 5; }

	line = "M";
	points = "";
	regions = "";
	for (a = 0; a < vals.length; a++) {
		y = gety(vals[a]);
		x = getx(times[a]);
		line += x + ",";
		line += y + " ";
		points += "<circle id='graphpoint-" + times[a] + "' class='graphpoint' r='3' cx='" + x + "' cy='" + y + "'></circle>";
		if (a > 0) { c = (getx(times[a]) + getx(times[a - 1])) / 2; } else { c = 0; }
		if (a < vals.length - 1) { d = (getx(times[a + 1]) + getx(times[a])) / 2; } else { d = size.width; }
		regions += "<rect class='graphhoverregion' data-v='" + vals[a] + "' data-t='" + times[a] + "' y='0' x='" + c + "' height='" + size.height + "' width='" + (d - c) + "'></rect>";
	}

	a = new Date(floorx(tmin, 1000 * 60 * 60 * 24));
	a.setDate(1);
	hscale = "";
	b = -25;
	while (a < tmax) {
		x = getx(a);
		if (x > b + 50) {
			hscale += "<text class='graphhscaletitle' x='" + getx(a) + "' y='" + (size.height - 10) + "'>" + monthnames[a.getMonth()] + "</text>";
			b = x;
		}
		hscale += "<path class='graphhscaleline' d='M " + getx(a) + "," + (size.height - 28) + " v " + (b == x ? 5 : 3) + "'/>";
		a.setMonth(a.getMonth() + 1);
	}

	a = 0;
	c = 0;
	d = Math.min(30, size.height / 3);
	for (b = 0; b < 12; b++) {//figure out vertical scale size
		if (Math.abs(gety(0) - gety(1 * Math.pow(10, b))) > d) { a = 1 * Math.pow(10, b); break; }
		if (Math.abs(gety(0) - gety(2 * Math.pow(10, b))) > d) { a = 2 * Math.pow(10, b); break; }
		if (Math.abs(gety(0) - gety(5 * Math.pow(10, b))) > d) { a = 5 * Math.pow(10, b); break; }
	}
	if ((vmax - vmin) / a > 1000) { qw("wtf error shouldnt happen"); return; }

	vscale = "";
	for (b = floorx(vmin, a) + a; b <= vmax; b += a) {
		vscale += "<text class='graphvscaletitle' x='0' y='" + (gety(b) - 2) + "'>" + smallu(b) + "</text>";
		vscale += "<path class='graphvscaleline' d='M 0," + gety(b) + " H " + size.width + "'/>";
	}

	el.innerHTML = "";
	el.setAttribute("viewBox", "0 0 " + size.width + " " + size.height);
	el.setAttribute("preserveAspectRatio", "none");

	if (opts.line) {
		a = document.createElementNS("http://www.w3.org/2000/svg", "path");
		a.classList.add("graphpath");
		a.setAttribute("d", line);
		el.appendChild(a);
	}

	if (opts.points) {
		a = document.createElementNS("http://www.w3.org/2000/svg", "g");
		a.innerHTML = points;
		a.classList.add("graphpoints");
		el.appendChild(a);
	}

	if (opts.vscale) {
		a = document.createElementNS("http://www.w3.org/2000/svg", "g");
		a.innerHTML = vscale;
		a.classList.add("graphvscale");
		el.appendChild(a);
	}

	if (opts.hscale) {
		a = document.createElementNS("http://www.w3.org/2000/svg", "g");
		a.innerHTML = hscale;
		a.classList.add("graphhscale");
		el.appendChild(a);
	}

	if (opts.title) {
		a = document.createElementNS("http://www.w3.org/2000/svg", "text");
		a.innerHTML = htmlentities(opts.title);
		a.classList.add("graphtitle");
		a.setAttribute("x", size.width / 2);
		a.setAttribute("y", 20);
		el.appendChild(a);
	}

	if (opts.hover) {
		a = document.createElementNS("http://www.w3.org/2000/svg", "g");
		a.innerHTML = regions;
		a.classList.add("graphhover");
		a.onmouseover = function (e) { opts.hover(e) };
		el.appendChild(a);
	}
}

function pushonce(array,val) {
	if (array.indexOf(val) == -1) { array.push(val); }
}

function strcompare(first, second) {
	// Calculates the similarity between two strings  
	// discuss at: http://phpjs.org/functions/similar_text
	first += '';
	second += '';

	var pos1 = 0,
        pos2 = 0,
        max = 0,
        firstLength = first.length,
        secondLength = second.length,
        p, q, l, sum;

	max = 0;

	for (p = 0; p < firstLength; p++) {
		for (q = 0; q < secondLength; q++) {
			for (l = 0;
            (p + l < firstLength) && (q + l < secondLength) && (first.charAt(p + l) === second.charAt(q + l)); l++);
			if (l > max) {
				max = l;
				pos1 = p;
				pos2 = q;
			}
		}
	}

	sum = max;

	if (sum) {
		if (pos1 && pos2) {
			sum += this.strcompare(first.substr(0, pos2), second.substr(0, pos2));
		}

		if ((pos1 + max < firstLength) && (pos2 + max < secondLength)) {
			sum += this.strcompare(first.substr(pos1 + max, firstLength - pos1 - max), second.substr(pos2 + max, secondLength - pos2 - max));
		}
	}

	return sum;
}

function strcomparescore(foundstring,templatestr) {
	return (strcompare(foundstring.toLowerCase(), templatestr.toLowerCase()) - Math.abs(foundstring.length - templatestr.length) / 2) / foundstring.length;
}

function registerfancybutton(el) {
	if (typeof el == "string") { el = elid(el); }
	var backstr = el.style.background;
	var hover = function (e) {
		var str = ""
		if (e) { str += "radial-gradient(100px at " + e.offsetX + "px " + e.offsetY + "px, rgba(255,255,255,0.3), rgba(255,255,255,0.1)),"; }
		str += backstr;
		el.style.background = str;
	}
	el.addEventListener("mousemove", hover);
	el.addEventListener("mouseleave", function () { hover(false); });
}

function reportimagebug(image, reportname, donecb) {
	var a, b, imgdata, uploaded;

	uploaded = function (t) {
		var id;
		id = t.match(/imgid='(\w{3,5})'/);
		if (!id) { qw("Upload failed, error: " + r); return; }
		dlpagepost("/submitbug.php",
			{ body: "-- automated image report --\n-- " + reportname + " --\n"+ document.location.origin + "/i/" + id[1] },
			function (t) { if (donecb) { donecb(); } },
			function () { qw("error sending auto report"); });
	}

	imgdata = image.toDataURL("image/png");
	dlpagepost("/i/upload.php", { img: imgdata }, uploaded, qw("Failed to upload bug image"));
}

function getuuid() {
	var d = new Date().getTime();
	var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
		var r = (d + Math.random() * 16) % 16 | 0;
		d = Math.floor(d / 16);
		return (c == 'x' ? r : (r & 0x3 | 0x8)).toString(16);
	});
	return uuid;
};

function validatecloneold(obj, propstring) {
	var a,b,c,d,r,name,type,flags,val,props,types;
	//propstr format:
	//name:type[/flags],...
	//
	//type:
	//i=int
	//n=number
	//s=string
	//b=bool
	//o=obj
	//a=array
	//
	//flags:
	//o=optional

	types={
		i:"number",
		n:"number",
		s:"string",
		b:"boolean",
		o:"object",
		a:"object"
	};

	props = [];
	propstring.replace(/(?:,\s*|^)(\w+):(\w+)(?:\/(\w+))?(?=$|,\s*)/g, function (qq, a, b, c) {
		props.push({ name: a, type: b, flags: c });
	});

	r={};

	for (a = 0; a < props.length; a++) {
		name = props[a].name;
		type = props[a].type;
		flags = props[a].flags;

		//check value
		val = obj[name];
		if (val == undefined) {
			if (flags.indexOf("o") != -1) { continue; }
			else { throw "required property " + name + " not found"; }
		}

		if (typeof val != types[type]) {
			throw "property " + name + " is of wrong base type";
		}

		//types
		if (type == "i" || type == "n") { r[name] = (type == "i" ? Math.round(val) : val); }
		else if (type == "s") { r[name] = val; }
		else if (type == "b") { r[name] = val; }
		else if (type == "o") {
			if (Array.isArray(val)) { throw "object " + name + " is in fact an array"; }
			r[name] = val;
		}
		else if (type == "a") {
			if (!Array.isArray(val)) { throw "property " + name + " is an object instead of array"; }
			r[name] = val;
		}
	}

	return r;
}



function validateclone(obj, str) {
	var a, b, c;
	//flags
	//o optional
	//d defaults to empty value of currect type if not found
	//n defaults to null if not found
	//a is an array of this type
	//m is a mapped object with any number of properties of the given type

	//unfinished js object validater
	var types = {
		i: "number",
		n: "number",
		s: "string",
		b: "boolean",
		o: "object",
		a: "object",
		parsedobj: "object",
		parsedarray: "object"
	};
	var defaults = {
		i: function () { return 0; },
		n: function () { return 0; },
		s: function () { return ""; },
		b: function () { return false; },
		o: function () { return {}; },
		a: function () { return []; },
		parsedobj: function () { return {}; },
		parsedarray: function () { return []; }
	};

	var parsegroup = function (str, offset) {
		var a, b, substr, orcount;
		var props = {};
		orcount = 0;

		var i = offset;
		while (true) {
			substr = str.slice(i);

			//discard comma's
			if (a = substr.match(/^\s*,/)) {
				i = i + a[0].length;
				continue;
			}

			//property
			if (a = substr.match(/^\s*(\w+):/)) {
				b = parseprop(str, a[1], i + a[0].length);
				i = b.i;
				b.orgroup = orcount;
				props[a[1]] = b;
				continue;
			}

			//or operator, check values and possibly do second part
			if (a = substr.match(/^\s*\|/)) {
				orcount++;
				i += a[0].length;
				continue;
			}

			//opening brace, start subquery
			if (a = substr.match(/^\s*\(/)) {
				b = parsegroup(str, i + a[0].length);
				b.orgroup = orcount;
				b.flags = "";
				props["group" + i] = b;
				i = b.i;
				continue;
			}

			//closing (curly) brace/bracket or end of string, return
			if ((a = substr.match(/^\s*(\)|\]|\})/)) || (a = substr.match(/\s*$/))) {
				return { type: "propgroup", i: i + a[0].length, props: props, orcount: orcount };
			}

			throw "no tokens matched at index " + i + ", '" + substr.slice(0, 20) + "'";
		}
	}

	var parseprop = function (str, propname, offset) {
		var a, b, c, substr, type, flags, sub, i;
		substr = str.slice(offset);

		//primitive type
		if (a = substr.match(/^\s*(\w+)/)) {
			type = a[1];
			i = offset + a[0].length;
		}

		//object type
		if (a = substr.match(/^\s*\{/)) {
			sub = parsegroup(str, offset + a[0].length);
			type = "parsedobj";
			i = sub.i;
		}

		if (!type) { throw "property not recognised near: " + substr.slice(0, 10); }

		//flags
		if (a = str.slice(i).match(/^\s*\/(\w+)/)) {
			flags = a[1];
			i += a[0].length;
		}
		else { flags = ""; }

		return { i: i, name: propname, type: type, sub: sub, flags: flags };
	}

	var execute = function (obj, propdata) {
		var a, b, c, d, r, orgroup, valid, prop, error;
		if (propdata.type != "propgroup") { return executeprop(obj, propdata); }

		for (orgroup = 0; orgroup <= propdata.orcount; orgroup++) {
			r = {};
			valid = true;
			for (a in propdata.props) {
				prop = propdata.props[a];
				if (prop.orgroup != orgroup) { continue; }

				b = execute(obj, prop);
				if (typeof b != "object") {
					if (prop.flags.indexOf("o") != -1) { continue; }//skip if optional [o]
					else if (prop.flags.indexOf("d") != -1 && defaults[prop.type]) { b = { val: defaults[prop.type]() }; }//assign default value if default tag [d]
					else if (prop.flags.indexOf("n") != -1) { b = { val: null }; }//assign null if nullable tag [n]
					else { error = b; valid = false; break; }//cancel parsing otherwise
				}

				if (prop.type == "propgroup") { applyobject(r, b.val) }
				else { r[prop.name] = b.val; }
			}
			if (valid) { break; }
		}

		if (valid) { return { val: r }; }
		else { return error; }
	}

	var checktype = function (rawval, type) {
		if (rawval === null) { return false;}
		if (typeof rawval != types[type]) { return false; }
		if ((type == "o" || type == "parsedobj") && Array.isArray(rawval)) { return false; }
		if ((type == "a" || type == "parsedarray") && !Array.isArray(rawval)) { return false; }
		return true;
	}

	var executeprop = function (obj, prop) {
		var a, b, c, d, valid, rawval, val, type;

		type = prop.type;

		if (prop.flags.indexOf("a") != -1) {
			if (!obj.hasOwnProperty(prop.name)) { return "property '" + prop.name + "' is not an own property of the object."; }
			rawval = obj[prop.name];

			if (!checktype(rawval, "parsedarray")) { return "property '" + prop.name + "' is not an array"; }

			val = [];
			for (b = 0; b < rawval.length; b++) {
				if (rawval[b] === undefined) { throw "missing array index " + b + " in property: " + prop.name; }
				if (!checktype(rawval[b], prop.type)) { return "index " + b + " in array is of wrong type"; }
				a = executepropinner(type, rawval[b], prop);
				if (typeof a != "object") { throw "invalid array index " + b + ", error: " + a; }
				val[b] = a.val;
			}
			return { val: val };
		}
		else if (prop.flags.indexOf("m") != -1) {//mapped object
			if (!obj.hasOwnProperty(prop.name)) { return "property '" + prop.name + "' is not an own property of the object."; }
			rawval = obj[prop.name];

			if (!checktype(rawval, "parsedobj")) { return "property '" + prop.name + "' is not a mapped object"; }

			val = {};
			for (b in rawval) {
				if (!rawval.hasOwnProperty(b)) { continue; }
				if (b.match(/\W/)) { throw "invalid obj map property name in map: " + prop.name; }
				if (rawval[b] === undefined) { throw "missing obj map index " + b + " in property: " + prop.name; }
				if (!checktype(rawval[b], prop.type)) { return "property " + b + " in mapped object is of wrong type"; }
				a = executepropinner(type, rawval[b], prop);
				if (typeof a!="object") { throw "invalid array index " + b + ", error" +a; }
				val[b] = a.val;
			}
			return { val: val };
		}
		else {
			if (!obj.hasOwnProperty(prop.name)) { return "property '" + prop.name + "' is not an own property of the object."; }
			rawval = obj[prop.name];
			if (!checktype(rawval, prop.type)) { return "property '" + prop.name + "' is of the wrong type."; }

			return executepropinner(type, rawval, prop);
		}
	}

	var executepropinner = function (type, rawval, prop) {
		var a, b, val;

		//types
		if (type == "i") { val = Math.round(rawval); }
		else if (type == "n") { val = rawval; }
		else if (type == "s") { val = rawval; }
		else if (type == "b") { val = rawval; }
		else if (type == "o") { val = rawval; }
		else if (type == "a") { val = rawval; }
		else if (type == "parsedobj") {
			a = execute(rawval, prop.sub);
			if (typeof a != "object") { throw "Parse failed in subobject, error: " + a; }
			val = a.val;
		}

		return { val: val };
	}

	var props = parseprop(str, "root", 0);
	if (!props) { return false; }
	try { a = execute({ root: obj }, props); }
	catch (b) { qw("Failed to validate object, error: " + b); return false; }
	if (typeof a != "object") { qw("Failed to validate object, error: " + a); return false; }
	return a.val;
}

function stringdownload(filename, text) {
	filedownload(filename,'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
}

function filedownload(filename, url) {
	var element = document.createElement('a');
	element.setAttribute('href', url);
	element.setAttribute('download', filename);

	element.style.display = 'none';
	document.body.appendChild(element);

	element.click();

	document.body.removeChild(element);
}

function fancycopy(copy,title) {
	var parser, outer, textarea;

	str='\
	<div style="position:fixed; top:30px; left:10%; right:10%; z-index:100000;">\
		<div style="border-radius:7px; background:#CCC; color:#000; font-family:sans-serif; font-size:13px; display:flex; flex-direction:column; padding:5px;">\
			<div>Copy the text above and save it to a file.</div>\
			<textarea style="margin-top:5px; height:60px; resize:none; box-sizing:border-box; overflow-x:hidden;" readonly></textarea>\
			<div style="margin-top:5px; text-align:center; cursor:pointer;" class="sliminput" onclick="this.parentElement.parentElement.remove();">Close</div>\
		</div>\
	</div>';

	parser = new DOMParser();
	outer = parser.parseFromString(str, "text/html").getElementsByTagName("body")[0].children[0];
	outer.querySelector("div>div>div").innerHTML = title || "Press ctrl+V to copy the text below";
	textarea = outer.querySelector("textarea");
	textarea.innerText = copy;

	outer.onclick = textarea.onselectstart = function () { textarea.focus(); textarea.select(); event.preventDefault();};

	document.body.appendChild(outer);
	textarea.focus();
	return outer;
}

function exportlocalstorage(pre) {
	var a, b;
	b = {};
	for (a in localStorage) {
		if (!pre || a.indexOf(pre) == 0) { b[a] = localStorage[a]; }
	}
	return JSON.stringify(b);
}

function importlocalstorage(str) {
	var a, b;
	if (typeof str == "string") { a = JSON.parse(str); }
	else { a = str;}
	for (b in a) {
		localStorage[a] = b;
	}
}

// opens the hints page (hints.html, next to index.html) in the default browser, where there is room for the table
function openHints() {
	var a = document.createElement("a");
	a.href = "hints.html";
	var url = a.href;
	if (window.alt1) { alt1.openBrowser(url); }
	else { window.open(url, "_blank"); }
}

/** shows a message in a panel that fits inside the app window */
function showMessagePanel(title, paragraphs) {
	var old = document.getElementById("msgpanel");
	if (old) { old.parentNode.removeChild(old); }
	var panel = document.createElement("div");
	panel.id = "msgpanel";
	panel.className = "msgpanel";
	var head = document.createElement("div");
	head.className = "msgtitle";
	head.appendChild(document.createTextNode(title));
	panel.appendChild(head);
	for (var a = 0; a < paragraphs.length; a++) {
		var par = document.createElement("div");
		par.className = "msgtext";
		par.appendChild(document.createTextNode(paragraphs[a]));
		panel.appendChild(par);
	}
	var close = document.createElement("div");
	close.className = "menubutton nisbutton2";
	close.appendChild(document.createTextNode("Close"));
	close.onclick = function () { if (panel.parentNode) { panel.parentNode.removeChild(panel); } };
	panel.appendChild(close);
	document.body.appendChild(panel);
}

function pagepopup(pagename,w,h){
	return window.open(location.origin + "/apps/alt1/help/" + pagename, null, "width=" + w + ",height=" + h);
}

function readstorage(key, fallback) {
	if (localStorage[key]) { return localStorage[key]; }
	return fallback;
}

function elcreate(tagname,classname,stylestr,attr,children) {
	var el = document.createElement(tagname);
	if (classname) {
		el.className = classname;
	}
	if (stylestr) {
		el.style.cssText = stylestr;
	}
	if (attr) {
		for (var a in attr) {
			if (attr[a] === false || attr[a] == null) { continue; }
			el.setAttribute(a, attr[a]);
		}
	}
	if (children!=null && children!=undefined) {
		if (!Array.isArray(children)) { children = [children]; }
		for (var a in children) {
			if (typeof children[a] != "object") { el.appendChild(document.createTextNode(children[a].toString())); }
			else { el.appendChild(children[a]); }
		}
	}
	return el;
}

function eldiv(strClass, objAttr, arrayChildren) {
	var classname, attr, children, tag,tagarg, el,childfrag;
	//reorder arguments
	var argi = 0;
	if (typeof arguments[argi] == "string") {
		var typedata = arguments[argi++].split(":");
		classname = typedata[0];
		var tagdata = typedata[1] ? typedata[1].split("/") : [];
		tag = tagdata[0];
		tagarg = tagdata[1];
	}
	if (typeof arguments[argi] == "object" && !Array.isArray(arguments[argi]) && !(arguments[argi] instanceof DocumentFragment)) { attr = arguments[argi++]; }
	if (typeof arguments[argi] == "object" && Array.isArray(arguments[argi])) { children = arguments[argi++]; }
	else if (typeof arguments[argi] == "object" && arguments[argi] instanceof DocumentFragment) { childfrag = arguments[argi++]; }
	attr = attr || {};
	if (classname) { attr["class"] = classname; }

	//start actual work
	tag = attr && attr.tag || tag || "div";
	if (tag == "input" && tagarg) { attr.type = tagarg; }
	if (tag == "frag") { el = document.createDocumentFragment(); }
	else {
		var el = (attr && attr.namespace ? document.createElementNS(attr.namespace, tag) : document.createElement(tag));
	}
	if (attr) {
		for (var a in attr) {
			if (attr[a] === false || attr[a] == null || a == "tag" || a == "namespace") { continue; }
			if (a.substr(0, 2) == "on") { el[a] = attr[a]; }
			else { el.setAttribute(a, attr[a]); }
		}
	}
	if (children != null && children != undefined) {
		if (!Array.isArray(children)) { children = [children]; }
		for (var a in children) {
			if (children[a] == null) { continue; }
			if (typeof children[a] != "object") { el.appendChild(document.createTextNode(children[a].toString())); }
			else { el.appendChild(children[a]); }
		}
	}
	else if (childfrag != null) {
		el.appendChild(childfrag);
	}
	return el;
}

function elfrag() {
	var el = document.createDocumentFragment();
	for (var a = 0; a < arguments.length; a++) {
		if (arguments[a] == null) { continue; }
		if (typeof arguments[a] != "object") { el.appendChild(document.createTextNode(arguments[a].toString())); }
		else { el.appendChild(arguments[a]); }
	}
	return el;
}

function elselect(obj, selected) {
	var frag = document.createDocumentFragment();
	var add = function (value, name) { frag.appendChild(eldiv({ tag: "option", value: value, selected: selected == value ? "" : null }, [name])); }
	if (Array.isArray(obj)) { for (var a = 0; a < obj.length; a++) { add(a, obj[a]); } }
	else { for (var a in obj) { add(a, obj[a]); } }
	return frag;
}

function bindAutoComplete(el, func) {
	if (typeof el == "string") { el = elid(el); }
	var scope = {};
	el.suggest = scope;
	scope.optel = null;
	scope.selectindex = -1;
	scope.suggests = null;
	scope.wordindex = 0;
	scope.words = [];
	scope.originalword = "";

	//options
	scope.autohide = true;
	scope.singleword = false;

	//allow array of words input
	if (Array.isArray(func)) {
		var wordarr = func;
		func = function (t, el) { return wordarr.filter(function (w) { return w.indexOf(t) != -1 }).map(function (w) { return { t: w } }); };
	}

	scope.obtainSuggests = function () {
		if (scope.singleword) {
			scope.words = [el.value];
			scope.wordindex = 0;
		}
		else {
			scope.words = el.value.split(" ");
			scope.wordindex = 0;
			for (var a = 0, l = 0; a < scope.words.length; a++) {
				scope.wordindex = a;
				l += scope.words[a].length;
				if (l > el.selectionStart) { break; }
			}
		}
		scope.originalword = scope.words[scope.wordindex];
		var r = func(scope.originalword, el);
		if (r) { scope.setSuggests(r); }
	}

	scope.setSuggests = function (suggests) {
		if (scope.optel) { scope.optel.remove(); scope.optel = null; }
		if (!suggests || suggests.length==0) { scope.suggests = null; return; }
		if (suggests && suggests.length > 15) { suggests.length = 15; }
		scope.suggests = suggests;
		scope.selectindex = -1;
		scope.optel = scope.optel || elcreate("div", "insg-opts");
		scope.optel.innerHTML = "";
		for (var a = 0; a < suggests.length; a++) {
			var opt = eldiv("insg-opt", [suggests[a].t, (suggests[a].n ? eldiv("insg-opt-n", [suggests[a].n]) : null)]);
			opt.onclick = function (str) { scope.insertSuggestion(str); el.focus(); }.bind(null, suggests[a].t);
			scope.optel.appendChild(opt);
		}
		el.parentElement.appendChild(scope.optel);
	}

	scope.selectSuggestion = function (index) {
		if (!scope.optel) { return; }
		if (!scope.suggests) { return; }
		index = Math.max(-1, Math.min(scope.suggests.length - 1, index));
		scope.selectindex = index;
		var els = scope.optel.children;
		for (var a = 0; a < els.length; a++) {
			els[a].classList.remove("selected");
		}
		if (scope.selectindex != -1 && els[scope.selectindex]) {
			els[scope.selectindex].classList.add("selected");
			els[scope.selectindex].focus();
		}
		var suggestedword = (scope.selectindex == -1 ? scope.originalword : scope.suggests[scope.selectindex].t);
		scope.words[scope.wordindex] = suggestedword;
		var offset = 0;
		for (var a = 0; a < scope.wordindex; a++) { offset += scope.words[a].length + 1; }
		var selend = offset + suggestedword.length;
		var selstart = 0;
		if (scope.originalword.toLocaleLowerCase().replace(/ /g, "_") == suggestedword.slice(0, scope.originalword.length).toLowerCase().replace(/ /g, "_")) {
			selstart = offset + scope.originalword.length;
		}
		else {
			selstart = offset;
		}

		el.value = scope.words.join(" ");
		el.selectionStart = selstart;
		el.selectionEnd = selend;
	}

	scope.insertSuggestion = function (str) {
		if (!str) {
			if (scope.selectindex == -1) {
				scope.setSuggests(null);
				return;
			}
			str = scope.suggests[scope.selectindex].t;
		}
		scope.selectindex = -1;
		scope.words[scope.wordindex] = str;
		el.value = scope.words.join(" ");
		el.selectionStart = el.selectionEnd;
		scope.setSuggests(null);
	}

	el.addEventListener("input", scope.obtainSuggests);

	el.addEventListener("blur", function (e) {
		if (scope.autohide) { setTimeout(scope.setSuggests.bind(null, null), 500); }
	});

	el.addEventListener("keydown", function (e) {
		if (e.keyCode == 32 && e.ctrlKey) { scope.obtainSuggests(); e.preventDefault(); }
		if (e.keyCode == 40 && !scope.suggests) { scope.obtainSuggests(); }
		if (e.keyCode == 40 && scope.suggests) { scope.selectSuggestion(scope.selectindex + 1); e.preventDefault(); }
		if (e.keyCode == 38 && scope.suggests) { scope.selectSuggestion(scope.selectindex - 1); e.preventDefault(); }
		if (e.keyCode == 39 && scope.suggests && scope.suggests.length > 0) { scope.insertSuggestion(); scope.obtainSuggests(); }
		if (e.keyCode == 9 && scope.suggests && scope.suggests.length > 0) { scope.insertSuggestion(); e.preventDefault(); }
		if (e.keyCode == 13 && scope.suggests && scope.suggests.length > 0) { scope.insertSuggestion(); e.preventDefault(); }
		if (e.keyCode == 27) { scope.setSuggests(null); el.value = el.value.slice(0, el.selectionStart); }
	});
	return scope;
}

function elclear(el) {
	if (typeof el == "string") { el = elid(el); }
	while (el.firstChild) { el.removeChild(el.firstChild); }
}

function elput(el,content) {
	if (typeof el == "string") { el = elid(el); }
	elclear(el);
	el.appendChild(content);
}

function jsonDecode(str) {
	if (str == "") { return null;}
	try { return JSON.parse(str); }
	catch (e) { return null; }
}

function jsonEncode(obj,pretty) {
	return JSON.stringify(obj, pretty ? 2 : 0);
}

RsApi = (function () {
	hiscore = function (player, callback) {
		dlpage("/data/getstats.php?player=" + lowname(player), function (t) {
			var obj = jsonDecode(t);
			if (!obj) { callback(false, player); return; }
			callback(obj, player);
		}, function () { callback(false, player); });
	}

	return { hiscore: hiscore };
})();

Object.defineProperty(Function.prototype, "b", {
	value: function () {
		//sick of typing null and not being able to use .bind on variable argument functions in events
		var args = arguments, me = this;
		return function () {
			return me.apply(null, args);
		};
	}
});

Object.defineProperty(Array.prototype, "bind", {
	value: function () {
		//ok this is is kinda lazy
		var args = arguments, me = this;
		return function () {
			for (var a = 0; a < me.length; a++) {
				me[a].apply(this, args);
			}
		}
	}
});

function randomint(min, max) {
	return Math.floor(min+Math.random()*(max-min+1));
}

function propnameOf(obj, prop) {
	for (var a in obj) { if (obj[a] == prop) { return a; } }
	return null;
}

function absoluteUrl(href) {
	//http://stackoverflow.com/questions/14780350/convert-relative-path-to-absolute-using-javascript
	var link = document.createElement("a");
	link.href = href;
	return (link.protocol + "//" + link.host + link.pathname + link.search + link.hash);
}

function isBetween(n,min,max) {
	if (isNaN(n)) { return false; }
	if (n < min) { return false; }
	if (n > max) { return false; }
	return true;
}

function repeatStr(str, n) {
	var r = "";
	for (var a = 0; a < n; a++) { r += str; }
	return r;
}

function completePromises(proms) {
	return Promise.all(proms.map(function (p) { return p.catch(function (e) { return e; }) }));
}

function startGA() {
	if (!window._gaq && (document.location.host == "runeapps.org" || window.testGA)) {
		window._gaq = window._gaq || [];
		_gaq.push(['_setAccount', 'UA-29246134-1']);
		(function () {
			var ga = document.createElement('script');
			ga.type = 'text/javascript';
			ga.async = true;
			ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'https://www') + '.google-analytics.com/ga.js';
			var s = document.getElementsByTagName('script')[0];
			s.parentNode.insertBefore(ga, s);
		})();
	}
}

if (window == top) { setTimeout(sendGA.b(), 1000); }
function sendGA(page) {
	if (document.location.host == "runeapps.org" || window.testGA) {
		startGA();
		if (!page) { _gaq.push(["_trackPageview"]); }
		else { _gaq.push(['_trackPageview', page]) }
	}
}

//depricated //TODO remove
function onPageReady(cb, waitstorage) {
	waitstorage = false;//TODO what the hell do i do with this
	var called = false;
	var changed = function () {
		if (called) { return; }
		if (document.readyState != "complete" && document.readyState != "interactive") { return; }
		if (waitstorage && !initStorage.ready) { return; }
		called = true;
		cb();
	}
	changed();
	window.addEventListener("DOMContentLoaded", changed);
	if (waitstorage) { initStorage(changed); }
}

initStorage.ready = false;
initStorage.loading = false;
function initStorage(cb) {
	if (document.location.protocol == "http:" || localStorage.protocol_imported_http) {
		initStorage.ready=true; 
		cb();
		return;
	}
	if (initStorage.loading) { return; }
	initStorage.loading = true;
	var usewindow = true;

	var onmessage = function (e) {
		if (e.origin != origin) { return; }
		if (e.data.slice(0, tag.length) != tag) { return; }
		var json = e.data.slice(tag.length);
		var obj = jsonDecode(json);
		for (var a in obj) {
			if (localStorage[a] == null) { localStorage[a] = obj[a]; }
		}
		window.removeEventListener("message", onmessage);
		if (!usewindow) { document.remove(el); }
		else { el.close(); }
		localStorage["protocol_imported_" + protocol] = "true";
		qw("imported localstorage from " + protocol);
		initStorage.ready = true;
		cb();
	};

	var protocol = "http";
	var tag = "localstoragedump:";
	var origin = protocol + "://" + document.location.hostname;
	var url = origin + "/exportstorage.html";
	var el = null;
	if (!usewindow) {
		el = eldiv(":iframe", { style: "display:none;", src: url });
		onPageReady(function () { document.body.appendChild(el); });
	}
	else {
		el = window.open(url);
	}

	window.addEventListener("message", onmessage);
	
}
;

/* ======================== bootstrap ======================== */

/* ---- bootstrap: names that scripts.js expects as globals ---- */
window.ImgRefCtx = A1lib.ImgRefCtx;
window.Rect = A1lib.Rect;

;

/* ======================== ffreader.js (PATCHED: tolerant header check) ======================== */
///<reference path="/alt1lib.js">
///<reference path="/runeappslib.js">
///<reference path="/imagedetect.js">
///<reference path="/apps/alt1/alt1doc.js">
///<reference path="/imagelibs/ocr.js">
"use strict";

/** @type {import("../../../libs/alt1/v0/windowexports.d.ts")} */
const dummy = {};


var FFWordTemplates = {"herring":{"w":42,"h":13,"d":"d52222222222222222222222283222222222222222e422222222222222222222222c4222222222222222e41322222232222222322223220222232222223222e7eee6224cee922e6ef3e6ef3e52e8eee6224dee8eec207d12c801e52ed400ed400e41ec207d12d901cee5024f04f334b91e6022e6022e41e5024f04f1127ee4124f05fbccc81e4122e4122e41e4124f05e0225ee4124f04f000001e4122e4122e41e4124f04f0226ee4124f02d822332e4122e4122e41e4124f02d722bee4124f024cfee52e4122e4122e41e4124f025deeae20122202221100120122201222012012220222104d2222222222222222222222222222222222224222ba222222222222222222222222222222222222afefc2"},"Beach":{"w":34,"h":10,"d":"5665422222222222222222222222d52222cdccfc3222222222222222222222e42222c7001e5222322222232222222322e41322c7122d514cee9227eef9224cffa2e7eee6ca67ac01c801e524202f22d90011ec207dccabd914f334b912234e34f11222e5024fc7000c95fbccc819ecaf35e02222e4124fc7122ab3f000005e200f34f02222e4124fc7125e70d822337e027f32d82232e4124fcfffe9014cfee52ceeab314cefa2e4124f"},"cod":{"w":19,"h":10,"d":"111111111111111114c111111111111111115e111111111111111215e3cff913ceeb214dee9ec90010c800aa1d800cef00113f0013f3f0016ee01115e0111f5e0115ef01113f0113f2f0116ed81121d811ab0d711be3ceea13ceeb104dee8e"},"Docks":{"w":33,"h":10,"d":"4555311111111111111111c4111111111cdbdfc3111111111111111e3111111111c7001ae111111111111111e3011111211c70111e613ceeb213cffa1e314e4aeee5c70111aa0c800aa1c90010e33e54d0010c701119a2f0013f2f00111e5e502f7211c70111b94e0111f5e01111eef3014bf91c70113f43f0113f2f01111e56d21112c7c7036ea00d811ab0d81121e30ab2211a8cfffc70013ceeb103ceea1e312d9edec2"},"bass":{"w":26,"h":10,"d":"d5222222222222222222222222e4222222222222222222222222e4132222223222222322222322e8eed4227eef922aeee62aeee6ec107d224202f26d10105d1010e5023f222234e34f73224f7322e4122f329ecaf325bfa225bfa2e5123f25e200f31222c82222c8eb228d06e027f33322a82322a8e6eee403ceeab35edec24edec2"},"River":{"w":28,"h":10,"d":"5665322283222222222222222222cdcdf722c4222222222222222222c7005f2220222222222322222223c7123f22e5d7222c84cee922e6efc7128e02e48c124f1c801e52ed40ceded402e43f229b2f334b91e602c829b022e41b72e54fbccc81e412c712e622e416d4e03f000001e412c7127e22e412eb902d822332e412c7122c92e4129f3124cfee52e412"},"trout":{"w":28,"h":8,"d":"1b61111121111111111111111b619fee6d5ef23ceeb21f4114e19fee1d500ed300c800aa1f3114f01d501d501e6013f0013f0f3114f01d501d501e4015e0111f1f3114f01d501d501e4113f0113f0f3115f01d501c701e4011d811ab0d711bf01c7015fd6e40113ceeb105ede8f015fd"},"Lake":{"w":25,"h":10,"d":"4311111111111c41111111111c711111111111e41111111111c701111111111e31111111111c701116eef811e314e43cee81c701112202f21e33e40c801e5c701111124e31e5e502f333a9c701119ebaf31eef314fbccc8c70115e100f31e56d13f00000c71116e016f30e30ab1c81122cffff8cedab31e302d73cfee5"},"pike":{"w":23,"h":13,"d":"22222222832d5222222222222222222c42e4222222222222232222202e31222223222e8efd522e52e315e54cee92ec208d22e41e34e50c801e5e5023f22e41e5e603f334b9e4122f32e41eef315fbccc8e5123f21e41e56d24f00000eb229d02e41e31bb2d82233e8dee402e41e313d74cfee5e4110022201201220121100e4122222222222222222222e4122222222222222222222"},"salmon":{"w":41,"h":10,"d":"1111111111111c4111111111111111111111111111111111111111e4011111111111111111111111111121111111111e411112111211111111111111211aeee516eef811e41d6eed4cef6113ceeb21d7eee5d001003202f21e40eb10bf305f01c800aa1ec107df721111123e31e41e5018c011f13f0013f0e5013f4bf9118ebaf30e40e4018a011f14e0111f1e4113f112c75e100f31e41e4118b011f13f0113f0e4013f211a85e016f30e40e4018b011f11d811ab0e4113fedec21cedab31e40e4018a011f113ceeb10e4013f"}};
// The Discovered Ratings window uses a new font, so instead of OCR the species and habitat
// words are recognised by matching them against reference words taken from the new interface.
FFDiscoveredReader.speciesWords = ["herring", "cod", "bass", "trout", "pike", "salmon"];
FFDiscoveredReader.habitatWords = ["Docks", "Lake", "River", "Beach"];
FFDiscoveredReader.tplCache = {};
FFDiscoveredReader.getTpl = function (key) {
	var c = FFDiscoveredReader.tplCache[key];
	if (c) { return c; }
	var t = FFWordTemplates[key];
	var vals = new Array(t.d.length);
	for (var a = 0; a < t.d.length; a++) { vals[a] = parseInt(t.d.charAt(a), 16) * 16 + 8; }
	return FFDiscoveredReader.tplCache[key] = { w: t.w, h: t.h, v: vals };
};
/** finds which of the given words appears in the ImageData, returns the word or "" */
FFDiscoveredReader.matchWord = function (imgdata, keys) {
	var w = imgdata.width, h = imgdata.height, d = imgdata.data;
	var lum = new Array(w * h);
	for (var a = 0; a < w * h; a++) { lum[a] = (d[a * 4] + d[a * 4 + 1] + d[a * 4 + 2]) / 3; }
	//with a see-through window the background is brighter than in the templates, take that off again
	var bg = lum.slice().sort(function (p, q) { return p - q; })[lum.length >> 1];
	if (bg > 50) { lum = lum.map(function (l) { return Math.max(0, 248 - (248 - l) * (248 - 36) / Math.max(40, 248 - bg)); }); }
	var bestkey = "", bestscore = 1e9;
	for (var k in keys) {
		var t = FFDiscoveredReader.getTpl(keys[k]);
		var allowed = Math.max(1, Math.floor(t.w * t.h * 0.03));
		for (var y = 0; y + t.h <= h; y++) {
			for (var x = 0; x + t.w <= w; x++) {
				var bad = 0;
				outer: for (var ty = 0; ty < t.h; ty++) {
					for (var tx = 0; tx < t.w; tx++) {
						if (Math.abs(lum[(y + ty) * w + x + tx] - t.v[ty * t.w + tx]) > 48) {
							bad++;
							if (bad > allowed) { break outer; }
						}
					}
				}
				if (bad <= allowed && bad < bestscore) { bestscore = bad; bestkey = keys[k]; }
			}
		}
	}
	return bestkey;
};

FFDiscoveredReader.img = null;
A1lib.imageDataFromUrl("ffdiscoveredanchor.data.png").then(q => FFDiscoveredReader.img = q);

/**
 * The game can draw windows with a see-through background. These functions compare only the solid (bright) pixels of
 * an anchor image, and check that the dark pixels are still darker than that.
 */
function ffSolidPart(needle, minbright) {
	if (!needle.solidpart) {
		var part = new ImageData(needle.width, needle.height);
		for (var i = 0; i < needle.data.length; i += 4) {
			for (var c = 0; c < 3; c++) { part.data[i + c] = needle.data[i + c]; }
			part.data[i + 3] = needle.data[i + 3] && Math.max(needle.data[i], needle.data[i + 1], needle.data[i + 2]) >= minbright ? 255 : 0;
		}
		needle.solidpart = part;
	}
	return needle.solidpart;
}
function ffMatchSeeThrough(img, needle, minbright, x, y) {
	var part = ffSolidPart(needle, minbright), d;
	try { d = img.toData(x, y, needle.width, needle.height).data; }
	catch (e) { return false; }
	var good = 0, solid = 0, bright = 0, dark = 0, ndark = 0;
	for (var i = 0; i < d.length; i += 4) {
		if (!needle.data[i + 3]) { continue; }
		var light = Math.max(d[i], d[i + 1], d[i + 2]);
		if (part.data[i + 3]) {
			solid++;
			bright += light;
			if (Math.abs(d[i] - part.data[i]) <= 40 && Math.abs(d[i + 1] - part.data[i + 1]) <= 40 && Math.abs(d[i + 2] - part.data[i + 2]) <= 40) { good++; }
		}
		else if (Math.max(needle.data[i], needle.data[i + 1], needle.data[i + 2]) < 45) { dark += light; ndark++; }
	}
	return good / solid >= 0.85 && dark / ndark < bright / solid * 0.75;
}
function ffFindSeeThrough(img, needle, minbright) {
	return A1lib.findSubimage(img, ffSolidPart(needle, minbright)).filter(function (p) { return ffMatchSeeThrough(img, needle, minbright, p.x, p.y); });
}

/**
 * The game can draw its interface bigger or smaller (Interface scaling in its graphics settings). Nothing can be read
 * then. These functions look for an anchor image in the other sizes, so the app can say what is wrong.
 */
function ffLum(img) {
	var r = new Uint8Array(img.width * img.height);
	for (var i = 0; i < r.length; i++) { r[i] = (img.data[i * 4] + img.data[i * 4 + 1] + img.data[i * 4 + 2]) / 3; }
	return r;
}
/** the brightness of an image in another size: blended between the pixels when it gets bigger, the average of the pixels when it gets smaller */
function ffScaleLum(src, sw, sh, s) {
	var w = Math.floor(sw * s), h = Math.floor(sh * s), r = new Float32Array(w * h);
	var at = function (x, y) { return src[Math.max(0, Math.min(sh - 1, y)) * sw + Math.max(0, Math.min(sw - 1, x))]; };
	for (var y = 0; y < h; y++) {
		for (var x = 0; x < w; x++) {
			if (s > 1) {
				var fx = (x + 0.5) / s - 0.5, fy = (y + 0.5) / s - 0.5, ix = Math.floor(fx), iy = Math.floor(fy);
				fx -= ix;
				fy -= iy;
				r[y * w + x] = (at(ix, iy) * (1 - fx) + at(ix + 1, iy) * fx) * (1 - fy) + (at(ix, iy + 1) * (1 - fx) + at(ix + 1, iy + 1) * fx) * fy;
				continue;
			}
			var sum = 0, weight = 0, x0 = x / s, x1 = (x + 1) / s, y0 = y / s, y1 = (y + 1) / s;
			for (var sy = Math.floor(y0); sy < y1 && sy < sh; sy++) {
				var wy = Math.min(sy + 1, y1) - Math.max(sy, y0);
				for (var sx = Math.floor(x0); sx < x1 && sx < sw; sx++) {
					var wt = wy * (Math.min(sx + 1, x1) - Math.max(sx, x0));
					sum += src[sy * sw + sx] * wt;
					weight += wt;
				}
			}
			r[y * w + x] = sum / weight;
		}
	}
	return { w: w, h: h, lum: r };
}
/** best place of the needle in this size within a part of the screen, as {score, pct, x, y}. A score of 1 is the same image, lighter or darker */
function ffMatchScaled(lum, w, h, nlum, nw, nh, pct, x1, y1, x2, y2) {
	var n = ffScaleLum(nlum, nw, nh, pct / 100), size = n.w * n.h, mean = 0, norm = 0, best = { score: 0, pct: pct, x: 0, y: 0 };
	for (var i = 0; i < size; i++) { mean += n.lum[i] / size; }
	for (var i = 0; i < size; i++) { n.lum[i] -= mean; norm += n.lum[i] * n.lum[i]; }
	//a bright and a dark place in each part of the needle. Most of the screen doesn't have that difference, so it is skipped fast.
	//The places are chosen with their neighbours, because the game doesn't draw a scaled letter exactly on the pixels
	var parts = 6, pairs = new Int32Array(parts * 3);
	var around = function (i) { return n.lum[i] * 2 + n.lum[i - 1] + n.lum[i + 1] + n.lum[i - n.w] + n.lum[i + n.w]; };
	for (var p = 0; p < parts; p++) {
		var hi = -1, lo = -1;
		for (var y = 1; y < n.h - 1; y++) {
			for (var x = Math.max(1, Math.floor(n.w * p / parts)); x < Math.min(n.w - 1, Math.floor(n.w * (p + 1) / parts)); x++) {
				var i = y * n.w + x;
				if (hi == -1 || around(i) > around(hi)) { hi = i; }
				if (lo == -1 || around(i) < around(lo)) { lo = i; }
			}
		}
		if (hi == -1) { return best; }
		pairs[p * 3] = hi % n.w + Math.floor(hi / n.w) * w;
		pairs[p * 3 + 1] = lo % n.w + Math.floor(lo / n.w) * w;
		pairs[p * 3 + 2] = Math.max(15, (around(hi) - around(lo)) / 12);
	}
	var hi0 = pairs[0], lo0 = pairs[1], dif0 = pairs[2];
	y2 = Math.min(h - n.h, y2);
	x2 = Math.min(w - n.w, x2);
	for (var y = Math.max(0, y1); y <= y2; y++) {
		for (var x = Math.max(0, x1), pos = y * w + x; x <= x2; x++, pos++) {
			if (lum[pos + hi0] - lum[pos + lo0] < dif0) { continue; }
			for (var p = 3; p < pairs.length && lum[pos + pairs[p]] - lum[pos + pairs[p + 1]] >= pairs[p + 2]; p += 3);
			if (p < pairs.length) { continue; }
			var sum = 0, sum2 = 0, dot = 0;
			for (var ny = 0; ny < n.h; ny++) {
				for (var nx = 0, i = pos + ny * w, j = ny * n.w; nx < n.w; nx++, i++, j++) {
					var v = lum[i];
					sum += v;
					sum2 += v * v;
					dot += v * n.lum[j];
				}
			}
			var score = dot / Math.sqrt(norm * Math.max(1, sum2 - sum * sum / size));
			if (score > best.score) { best = { score: score, pct: pct, x: x, y: y }; }
		}
	}
	return best;
}
/**
 * What to do about a scaled interface. There are two causes: Interface Scaling in the game, and the display scaling of
 * Windows, which the game follows since 2023 (then the interface is 125% while the game says 100%).
 * Alt1 knows the scaling of Windows, as 1.25 or as 125.
 */
function ffScaleHelp(pct) {
	var windows = window.alt1 && +alt1.rsScaling || 0;
	if (windows > 10) { windows /= 100; }
	var fromWindows = windows && Math.abs(windows - 1) >= 0.03;
	var override = "close the game, right-click rs2client.exe (in C:\\ProgramData\\Jagex\\launcher, for Steam in the launcher folder of RuneScape), choose Properties, Compatibility, 'Change high DPI settings', tick 'Override high DPI scaling behavior', choose 'System' and start the game again.";
	return [
		"The game draws its interface at about " + pct + "% of the normal size. This app can only read it at 100%. That also goes for the catch list, the tackle panel and the chat."
	].concat(fromWindows ? [
		"Windows scales your screen to " + Math.round(windows * 100) + "% and the game follows that. To turn that off for the game: " + override,
		"Keep 'Interface Scaling' at 100% in the graphics settings of the game. Setting the scale of Windows to 100% works too."
	] : [
		"Set 'Interface Scaling' to 100% in the graphics settings of the game.",
		"Is it 100% already? Then the game follows the display scaling of Windows (Settings, System, Display, Scale). To turn that off for the game: " + override
	]);
}
/**
 * Looks for the needle in the sizes that the game has, 70% to 300%. That takes up to a second (more on a big screen),
 * so it is done in steps of 50 ms. Calls done with the size in percent, or with 0 when the needle is not found in another size.
 */
function ffFindScale(hay, needle, done) {
	var w = hay.width, h = hay.height, lum = ffLum(hay), nlum = ffLum(needle), pcts = [];
	//bigger first, that is used more than smaller
	for (var pct = 103; pct <= 300; pct += 3) { pcts.push(pct); }
	for (var pct = 97; pct >= 70; pct -= 3) { pcts.push(pct); }
	var match = function (pct, x1, y1, x2, y2) { return ffMatchScaled(lum, w, h, nlum, needle.width, needle.height, pct, x1, y1, x2, y2); };
	var step = function () {
		var end = Date.now() + 50;
		while (pcts.length && Date.now() < end) {
			var near = match(pcts.shift(), 0, 0, w, h), best = near;
			if (near.score < 0.5) { continue; }
			//the real size is near this one. A size in between can fit worse, so try them all
			for (var pct = near.pct - 12; pct <= near.pct + 12; pct++) {
				var fine = match(pct, near.x - 5, near.y - 5, near.x + 5, near.y + 5);
				if (fine.score > best.score) { best = fine; }
			}
			//the game has steps of 5%. At 100% it is not the size that is wrong
			var size = Math.abs(best.pct - Math.round(best.pct / 5) * 5) <= 1 ? Math.round(best.pct / 5) * 5 : best.pct;
			if (best.score >= 0.75 && size != 100) { done(size); return; }
		}
		if (pcts.length) { setTimeout(step, 0); }
		else { done(0); }
	};
	step();
}

function FFDiscoveredReader() {
	this.pos = null;
	/**
	 * Finds the "DISCOVERED RATINGS" title of the window.
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.find = function (img) {
		if (!FFDiscoveredReader.img) { return false; }
		if (!img) { img = A1lib.captureHoldFullRs(); }
		if (!img) { return false; }
		var poslist = A1lib.findSubimage(img, FFDiscoveredReader.img);
		if (!poslist.length) { poslist = ffFindSeeThrough(img, FFDiscoveredReader.img, 225); }
		this.pos = poslist.length ? poslist[0] : null;
		return !!this.pos;
	}
	/**
	 * Reads species and habitat of the six rows. Positions are relative to the title text.
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.read = function (img) {
		if (!this.pos) { return null; }
		if (!img) { img = A1lib.captureHoldFullRs(); }
		if (!img) { return null; }
		var rowtops = [72, 92, 112, 131, 151, 171];
		var r = [];
		try {
			for (var a = 0; a < rowtops.length; a++) {
				var y = this.pos.y + rowtops[a] - 6;
				var species = img.toData(this.pos.x - 158, y, 123, 26);
				var habitat = img.toData(this.pos.x - 31, y, 59, 26);
				r[a] = {
					name: FFDiscoveredReader.matchWord(species, FFDiscoveredReader.speciesWords),
					location: FFDiscoveredReader.matchWord(habitat, FFDiscoveredReader.habitatWords),
					weight: "", bait: "", hook: "", dist: "",
				};
			}
		} catch (e) {
			qw("failed to read ff species interface: " + e);
			return null;
		}
		return r;
	}
}

FFMenuReader.castimg = null;
FFMenuReader.baitbutton = null;
A1lib.imageDataFromUrl("castimg.data.png").then(i => FFMenuReader.castimg = i);
A1lib.imageDataFromUrl("baitbutton.data.png").then(i => FFMenuReader.baitbutton = i);

function FFMenuReader() {
	this.pos = null;
	/**
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.find = function (img) {
		if (!FFMenuReader.castimg || !FFMenuReader.baitbutton) { return false; }
		if (!img) { img = A1lib.captureHoldFullRs(); }
		if (!img) { return false; }

		var minfit = 3;
		// New tackle interface (rounded gold-bordered buttons).
		// The bait buttons are used to locate the panel; the selected bait button does not match,
		// so 7 of the 8 are expected. The Cast button is not required.
		var baitbutton = A1lib.findSubimage(img, FFMenuReader.baitbutton);
		if (baitbutton.length < 3) {
			//see-through panel: only the gold edge of the buttons. Other buttons can have the same edge, so more of them have to fit
			baitbutton = ffFindSeeThrough(img, FFMenuReader.baitbutton, 70);
			minfit = 5;
		}
		if (baitbutton.length < 3) { qw("tackle panel: only " + baitbutton.length + " bait buttons matched"); return false; }

		// The matched buttons sit on a fixed grid (top row / bottom row, 4 columns). Some buttons never match
		// (the selected one, one under an overlay box, a hovered one), so taking the smallest x/y of the matches
		// can be off by a whole column. Instead pick the grid origin that explains the most matches.
		var rowoffs = [[1, 41, 81, 119], [0, 40, 80, 120]];
		var fit = function (ox, oy) {
			var n = 0;
			for (var a = 0; a < baitbutton.length; a++) {
				var m = baitbutton[a];
				for (var r = 0; r < 2; r++) {
					if (Math.abs(m.y - (oy + r * 38)) > 1) { continue; }
					for (var c = 0; c < 4; c++) {
						if (Math.abs(m.x - (ox + rowoffs[r][c])) <= 1) { n++; r = 2; break; }
					}
				}
			}
			return n;
		};
		var best = null, bestfit = -1;
		for (var a = 0; a < baitbutton.length; a++) {
			for (var r = 0; r < 2; r++) {
				for (var c = 0; c < 4; c++) {
					var cx = baitbutton[a].x - rowoffs[r][c];
					var cy = baitbutton[a].y - r * 38;
					var f = fit(cx, cy);
					// ties: prefer the left-most / top-most grid
					if (f > bestfit || (f == bestfit && (cx < best.ox || (cx == best.ox && cy < best.oy)))) {
						bestfit = f; best = { ox: cx, oy: cy };
					}
				}
			}
		}
		if (!best || bestfit < minfit) { qw("tackle panel: bait buttons did not fit the grid"); return false; }

		// The panel rarely moves, so be sticky: while the known position still explains almost as many
		// buttons as the best candidate, keep it. A different position has to win twice in a row
		// (or be very clear) before it replaces the known one.
		var last = this.pos;
		if (last) {
			var lastfit = fit(last.ox, last.oy);
			if (lastfit >= 3 && lastfit >= bestfit - 1) { this.pending = null; return true; }
			var pend = this.pending;
			if (pend && Math.abs(pend.ox - best.ox) <= 2 && Math.abs(pend.oy - best.oy) <= 2) { pend.n++; }
			else { pend = this.pending = { ox: best.ox, oy: best.oy, n: 1 }; }
			if (bestfit < 6 && pend.n < 2) { return true; }
		}
		this.pending = null;
		var ox = best.ox, oy = best.oy;
		// ox,oy = top-left of the bait button grid. Everything is drawn relative to this.
		this.pos = { x: ox - 54, y: oy - 28, w: 266, h: 340, ox: ox, oy: oy };
		return true;
	}
	/**
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.read = function (img) {
		//no need the actually read, this the position
	}
}

// text colours of the catch list: tan for normal rows, cream for highlighted rows
FFLastReader.textcolors = [[164, 164, 103], [241, 216, 176]];
FFLastReader.img = null;
A1lib.imageDataFromUrl("lastimg.data.png").then(i => FFLastReader.img = i);


function FFLastReader() {
	this.pos = null;
	/**
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.find = function (img) {
		if (!img) { img = A1lib.captureHoldFullRs(); }

		var poslist = A1lib.findSubimage(img, FFLastReader.img);
		if (poslist.length == 0) { poslist = ffFindSeeThrough(img, FFLastReader.img, 215); }
		if (poslist.length == 0) { return false; }
		this.pos = poslist[0];
		return true;
	}

	/**
	 * Tolerant check that the "Species" header is still on screen
	 * (RuneScape draws the header text with slightly different edges, so an exact pixel match no longer works)
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.headerVisible = function (img) {
		if (!this.pos || !FFLastReader.img) { return false; }
		var region;
		try { region = img.toData(this.pos.x, this.pos.y, FFLastReader.img.width, FFLastReader.img.height); }
		catch (e) { return false; }
		var bad = 0;
		var total = FFLastReader.img.width * FFLastReader.img.height;
		for (var pi = 0; pi < total * 4; pi += 4) {
			if (Math.abs(region.data[pi] - FFLastReader.img.data[pi]) > 40 ||
				Math.abs(region.data[pi + 1] - FFLastReader.img.data[pi + 1]) > 40 ||
				Math.abs(region.data[pi + 2] - FFLastReader.img.data[pi + 2]) > 40) {
				bad++;
			}
		}
		return bad / total <= 0.15 || ffMatchSeeThrough(img, FFLastReader.img, 215, this.pos.x, this.pos.y);
	}

	/**
	 * Reads one row of the catch list. Row 0 is the top row, rows are 22px apart.
	 * Only the player's own catches are drawn in the tan colour that is read here;
	 * catches of other players (assists) are white and come back empty.
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.readRow = function (img, row) {
		var buffer;
		try { buffer = img.toData(this.pos.x - 1, this.pos.y + 19 + 22 * row, 400, 20); }
		catch (e) { return null; }
		var r = {};
		r.fishtype = readDgfontString(buffer, 0, 13, 45, FFLastReader.textcolors);
		r.location = readDgfontString(buffer, 55, 13, 40, FFLastReader.textcolors);
		r.weight = readDgfontString(buffer, 125, 13, 30, FFLastReader.textcolors);
		r.hook = readDgfontString(buffer, 225, 13, 60, FFLastReader.textcolors);
		r.dist = readDgfontString(buffer, 300, 13, 25, FFLastReader.textcolors);
		r.score = readDgfontString(buffer, 350, 13, 35, FFLastReader.textcolors);

		r.weight = +r.weight;
		r.score = r.score.replace("m", "");//% is read as m as % isn't supported by the font

		var colsets = {
			"Error": [6194, 5521, 4964],
			"Worm": [8893, 6252, 4952],
			"Locust": [10319, 13822, 5146],
			"Maggot": [9254, 7995, 5012],
			"Cricket": [12319, 10714, 3609],
			"Green M": [13313, 19701, 5449],
			"Grey M": [13079, 12194, 11781],
			"Crayfish": [9103, 8405, 7954],
			"Shrimp": [13146, 9442, 7790],
		};
		var coldiff = function (r, g, b, col) { return Math.abs(r - col[0]) + Math.abs(g - col[1]) + Math.abs(b - col[2]); };
		var data = buffer.data;
		//background of this row, next to the icon. When the window is see-through this is not the normal row colour
		var emptyrow = colsets["Error"].map(function (c) { return c / 256; });
		var bg = [0, 1, 2].map(function (c) {
			var vals = [];
			for (var y = 0; y < 16; y++) {
				for (var x = 0; x < 12; x++) { vals.push(data[buffer.pixelOffset(174 + x, y) + c], data[buffer.pixelOffset(206 + x, y) + c]); }
			}
			return vals.sort(function (p, q) { return p - q; })[vals.length >> 1];
		});
		var colsum = [0, 0, 0];
		var bgsum = [0, 0, 0];
		var nbg = 0;
		for (var x = 0; x < 16; x++) {
			for (var y = 0; y < 16; y++) {
				var i = buffer.pixelOffset(188 + x, y);
				var isbg = coldiff(data[i], data[i + 1], data[i + 2], bg) < 45;
				if (isbg) { nbg++; }
				for (var c = 0; c < 3; c++) {
					colsum[c] += data[i + c];
					if (isbg) { bgsum[c] += data[i + c]; }
				}
			}
		}

		var best = "Error";
		var bgdiff = coldiff(bg[0], bg[1], bg[2], emptyrow);
		if (bgdiff > 12) {
			//a different background adds the same colour once for every background pixel. The soft edges of the icon count
			//partly and parts of the icon can look like the background, so the exact number is not known: use the bait that needs the least other change to explain the colours
			var shift = [0, 1, 2].map(function (c) { return (nbg > 40 ? bgsum[c] / nbg : bg[c]) - emptyrow[c]; });
			var first = Infinity, second = Infinity;
			for (var a in colsets) {
				var score = Infinity;
				for (var n = Math.max(0, nbg - 60); n <= Math.min(256, nbg + 80); n += 2) {
					score = Math.min(score, coldiff(colsum[0] - n * shift[0], colsum[1] - n * shift[1], colsum[2] - n * shift[2], colsets[a]));
				}
				if (score < first) { second = first; first = score; best = a; }
				else if (score < second) { second = score; }
			}
			//rather no result than a wrong one
			if (first > 1100 || second - first < 700) { best = "Error"; }
		}
		if (best == "Error" && bgdiff < 40) {
			var bestscore = 2200;
			for (var a in colsets) {
				var d = coldiff(colsum[0], colsum[1], colsum[2], colsets[a]);
				if (d < bestscore) { bestscore = d; best = a; }
			}
		}

		r.bait = best;

		return r;
	}

	/**
	 * Reads the visible rows of the catch list, oldest (bottom) first.
	 * Returns null when the catch list is not on screen.
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.readRows = function (img, nrows) {
		if (!img) { img = A1lib.captureHoldFullRs(); }
		if (!img) { return null; }
		if (!this.pos) { return null; }
		if (!this.headerVisible(img)) { return null; }
		var rows = [];
		this.visible = [];//the same rows by their place in the list, the newest first
		for (var row = (nrows || 6) - 1; row >= 0; row--) {
			var r = this.visible[row] = this.readRow(img, row);
			if (r) { rows.push(r); }
		}
		return rows;
	}

	/**
	 * Reads the top row only (kept for compatibility)
	 * @param {typeof A1lib.ImgRefBind} img 
	 */
	this.read = function (img) {
		if (!img) { img = A1lib.captureHoldFullRs(); }
		if (!img) { return null; }
		if (!this.pos) { return null; }
		if (!this.headerVisible(img)) { qw("failed to read ff last catch"); return null; }
		return this.readRow(img, 0);
	}
}


//legacy code from dgkey turns out to read this font.
//here be dragons! stay away
function readDgfontString(buf, x, y, maxwidth, colors) {
	var coldiffat = function (buf, x, y, r, g, b) {
		var w = buf.width;
		var i = x * 4 + y * w * 4;
		return Math.max(Math.abs(r - buf.data[i]), Math.abs(g - buf.data[i + 1]), Math.abs(b - buf.data[i + 2]));
	}
	var readplayerchar = function (buf, x, y, r, g, b) {
		if (coldiffat(buf, x + 0, y - 7, r, g, b) < 3) {
			if (coldiffat(buf, x + 1, y - 7, r, g, b) < 3) {
				if (coldiffat(buf, x - 1, y - 6, r, g, b) < 3) {
					if (coldiffat(buf, x + 2, y - 7, r, g, b) < 3) {
						if (coldiffat(buf, x + 3, y - 5, r, g, b) < 3) {
							if (coldiffat(buf, x + 1, y - 2, r, g, b) < 3) {
								return { chr: 'Q', cw: 7, ds: -2, de: 5 };
							}
							else {
								if (coldiffat(buf, x - 1, y - 4, r, g, b) < 3) {
									return { chr: 'O', cw: 7, ds: -2, de: 5 };
								}
								else {
									return { chr: '8', cw: 7, ds: -2, de: 5 };
								}
							}
						}
						else {
							if (coldiffat(buf, x - 1, y - 7, r, g, b) < 3) {
								return { chr: '5', cw: 6, ds: -2, de: 4 };
							}
							else {
								return { chr: 'S', cw: 7, ds: -2, de: 5 };
							}
						}
					}
					else {
						if (coldiffat(buf, x + 1, y - 3, r, g, b) < 3) {
							return { chr: 'G', cw: 7, ds: -3, de: 4 };
						}
						else {
							if (coldiffat(buf, x - 2, y - 5, r, g, b) < 3) {
								return { chr: 'C', cw: 7, ds: -3, de: 4 };
							}
							else {
								return { chr: '3', cw: 6, ds: -2, de: 4 };
							}
						}
					}
				}
				else {
					if (coldiffat(buf, x + 1, y - 4, r, g, b) < 3) {
						if (coldiffat(buf, x + 3, y - 4, r, g, b) < 3) {
							if (coldiffat(buf, x + 2, y - 3, r, g, b) < 3) {
								return { chr: 'R', cw: 7, ds: -1, de: 6 };
							}
							else {
								return { chr: 'B', cw: 7, ds: -1, de: 6 };
							}
						}
						else {
							if (coldiffat(buf, x + 1, y + 0, r, g, b) < 3) {
								return { chr: 'E', cw: 5, ds: -1, de: 4 };
							}
							else {
								return { chr: 'F', cw: 5, ds: -1, de: 4 };
							}
						}
					}
					else {
						if (coldiffat(buf, x - 1, y - 7, r, g, b) < 3) {
							if (coldiffat(buf, x + 3, y - 7, r, g, b) < 3) {
								return { chr: 'J', cw: 6, ds: -2, de: 4 };
							}
							else {
								return { chr: 'T', cw: 5, ds: -2, de: 3 };
							}
						}
						else {
							if (coldiffat(buf, x + 0, y - 6, r, g, b) < 3) {
								if (coldiffat(buf, x + 3, y - 7, r, g, b) < 3) {
									return { chr: 'P', cw: 7, ds: -1, de: 6 };
								}
								else {
									return { chr: 'D', cw: 7, ds: -1, de: 6 };
								}
							}
							else {
								if (coldiffat(buf, x + 3, y - 6, r, g, b) < 3) {
									return { chr: '7', cw: 6, ds: -1, de: 5 };
								}
								else {
									return { chr: 'Z', cw: 7, ds: -1, de: 6 };
								}
							}
						}
					}
				}
			}
			else {
				if (coldiffat(buf, x + 1, y - 4, r, g, b) < 3) {
					if (coldiffat(buf, x + 3, y - 3, r, g, b) < 3) {
						if (coldiffat(buf, x + 1, y + 0, r, g, b) < 3) {
							return { chr: 'b', cw: 6, ds: -1, de: 5 };
						}
						else {
							return { chr: 'h', cw: 6, ds: -1, de: 5 };
						}
					}
					else {
						if (coldiffat(buf, x + 3, y - 6, r, g, b) < 3) {
							return { chr: 'K', cw: 6, ds: -1, de: 5 };
						}
						else {
							return { chr: 'H', cw: 7, ds: -1, de: 6 };
						}
					}
				}
				else {
					if (coldiffat(buf, x + 2, y - 4, r, g, b) < 3) {
						if (coldiffat(buf, x + 1, y - 6, r, g, b) < 3) {
							if (coldiffat(buf, x - 1, y - 6, r, g, b) < 3) {
								return { chr: '0', cw: 7, ds: -3, de: 4 };
							}
							else {
								return { chr: 'N', cw: 7, ds: -1, de: 6 };
							}
						}
						else {
							if (coldiffat(buf, x + 0, y - 5, r, g, b) < 3) {
								return { chr: 'k', cw: 5, ds: -1, de: 4 };
							}
							else {
								return { chr: 'X', cw: 7, ds: -1, de: 6 };
							}
						}
					}
					else {
						if (coldiffat(buf, x + 1, y + 0, r, g, b) < 3) {
							return { chr: 'L', cw: 5, ds: -1, de: 4 };
						}
						else {
							if (coldiffat(buf, x + 1, y - 6, r, g, b) < 3) {
								return { chr: 'M', cw: 8, ds: -1, de: 7 };
							}
							else {
								return { chr: 'l', cw: 3, ds: -1, de: 2 };
							}
						}
					}
				}
			}
		}
		else {
			if (coldiffat(buf, x + 1, y - 4, r, g, b) < 3) {
				if (coldiffat(buf, x + 2, y - 3, r, g, b) < 3) {
					if (coldiffat(buf, x + 2, y - 8, r, g, b) < 3) {
						return { chr: 'd', cw: 6, ds: -2, de: 4 };
					}
					else {
						if (coldiffat(buf, x - 1, y - 2, r, g, b) < 3) {
							if (coldiffat(buf, x + 0, y - 2, r, g, b) < 3) {
								return { chr: 'e', cw: 6, ds: -2, de: 4 };
							}
							else {
								if (coldiffat(buf, x + 2, y + 0, r, g, b) < 3) {
									if (coldiffat(buf, x - 1, y + 2, r, g, b) < 3) {
										return { chr: 'g', cw: 6, ds: -2, de: 4 };
									}
									else {
										return { chr: 'q', cw: 6, ds: -2, de: 4 };
									}
								}
								else {
									return { chr: 'o', cw: 6, ds: -2, de: 4 };
								}
							}
						}
						else {
							if (coldiffat(buf, x + 0, y - 4, r, g, b) < 3) {
								if (coldiffat(buf, x + 2, y - 4, r, g, b) < 3) {
									return { chr: 'z', cw: 6, ds: -1, de: 5 };
								}
								else {
									return { chr: 'a', cw: 6, ds: -2, de: 4 };
								}
							}
							else {
								return { chr: 'm', cw: 7, ds: -1, de: 6 };
							}
						}
					}
				}
				else {
					if (coldiffat(buf, x + 0, y - 4, r, g, b) < 3) {
						if (coldiffat(buf, x + 2, y - 4, r, g, b) < 3) {
							return { chr: 'n', cw: 6, ds: -1, de: 5 };
						}
						else {
							return { chr: 'c', cw: 5, ds: -2, de: 3 };
						}
					}
					else {
						if (coldiffat(buf, x + 2, y - 4, r, g, b) < 3) {
							if (coldiffat(buf, x + 3, y - 4, r, g, b) < 3) {
								return { chr: 's', cw: 6, ds: -1, de: 5 };
							}
							else {
								if (coldiffat(buf, x + 1, y - 7, r, g, b) < 3) {
									return { chr: '6', cw: 7, ds: -2, de: 5 };
								}
								else {
									return { chr: 'p', cw: 6, ds: -1, de: 5 };
								}
							}
						}
						else {
							if (coldiffat(buf, x + 1, y - 7, r, g, b) < 3) {
								return { chr: '1', cw: 4, ds: -1, de: 3 };
							}
							else {
								return { chr: 'V', cw: 7, ds: -3, de: 4 };
							}
						}
					}
				}
			}
			else {
				if (coldiffat(buf, x + 0, y - 5, r, g, b) < 3) {
					if (coldiffat(buf, x + 0, y - 4, r, g, b) < 3) {
						if (coldiffat(buf, x - 1, y - 7, r, g, b) < 3) {
							return { chr: '9', cw: 7, ds: -5, de: 2 };
						}
						else {
							return { chr: 'A', cw: 7, ds: -1, de: 6 };
						}
					}
					else {
						if (coldiffat(buf, x - 2, y + 1, r, g, b) < 3) {
							return { chr: 'j', cw: 5, ds: -3, de: 2 };
						}
						else {
							return { chr: 'i', cw: 3, ds: -1, de: 2 };
						}
					}
				}
				else {
					if (coldiffat(buf, x + 1, y - 5, r, g, b) < 3) {
						if (coldiffat(buf, x + 2, y - 7, r, g, b) < 3) {
							return { chr: 'Y', cw: 5, ds: -2, de: 3 };
						}
						else {
							return { chr: 'f', cw: 5, ds: -2, de: 3 };
						}
					}
					else {
						if (coldiffat(buf, x - 1, y - 6, r, g, b) < 3) {
							if (coldiffat(buf, x - 1, y - 7, r, g, b) < 3) {
								return { chr: 'U', cw: 7, ds: -2, de: 5 };
							}
							else {
								return { chr: 't', cw: 4, ds: -2, de: 2 };
							}
						}
						else {
							if (coldiffat(buf, x - 1, y - 4, r, g, b) < 3) {
								if (coldiffat(buf, x + 2, y - 4, r, g, b) < 3) {
									return { chr: 'u', cw: 6, ds: -2, de: 4 };
								}
								else {
									return { chr: 'w', cw: 7, ds: -2, de: 5 };
								}
							}
							else {
								if (coldiffat(buf, x + 0, y - 4, r, g, b) < 3) {
									if (coldiffat(buf, x + 2, y - 4, r, g, b) < 3) {
										return { chr: 'r', cw: 5, ds: -1, de: 4 };
									}
									else {
										if (coldiffat(buf, x + 0, y - 3, r, g, b) < 3) {
											if (coldiffat(buf, x - 2, y - 5, r, g, b) < 3) {
												return { chr: '4', cw: 5, ds: -3, de: 2 };
											}
											else {
												return { chr: 'y', cw: 6, ds: -4, de: 2 };
											}
										}
										else {
											return { chr: 'x', cw: 7, ds: -1, de: 6 };
										}
									}
								}
								else {
									if (coldiffat(buf, x - 2, y - 5, r, g, b) < 3) {
										return { chr: 'W', cw: 9, ds: -3, de: 6 };
									}
									else {
										if (coldiffat(buf, x + 1, y - 7, r, g, b) < 3) {
											return { chr: '2', cw: 7, ds: -1, de: 6 };
										}
										else {
											if (coldiffat(buf, x + 2, y - 4, r, g, b) < 3) {
												return { chr: 'v', cw: 7, ds: -3, de: 4 };
											}
											else {
												return { chr: '_', cw: 7, ds: -2, de: 5 };
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
	}

	var dx = 0;
	var empties = 0;
	var str = "";
	while (dx < maxwidth) {
		var color = null;
		for (var a = 0; a < colors.length; a++) {
			if (coldiffat(buf, x + dx, y, colors[a][0], colors[a][1], colors[a][2]) < 3) {
				color = colors[a];
				break;
			}
		}
		if (!color) { empties++; dx++; continue; }
		var chr = readplayerchar(buf, x + dx, y, color[0], color[1], color[2]);
		empties += chr.ds;
		if (empties >= 3 && str != "") { str += " "; }
		empties = 0;
		dx += chr.de;
		str += chr.chr;
	}
	return str;
}

;

/* ======================== scripts.js (fish flingers logic) ======================== */
///<reference path="/alt1lib.js">
///<reference path="/runeappslib.js">
///<reference path="/imagedetect.js">
///<reference path="/apps/alt1/alt1doc.js">
///<reference path="ffreader.js"/>
"use strict";

var locations = [
	"Docks",
	"Lake",
	"River",
	"Beach"
];

var fishtypes = [
	"Herring",
	"Bass",
	"Cod",
	"Pike",
	"Salmon",
	"Trout"
];

var percentages = [
	"0",
	"16",
	"33",
	"50",
	"66",
	"83",
	"100"
];

var hooks = [
	{ n: "Bone", rel: [1] },
	{ n: "Wood", rel: [0] },
	{ n: "Double", rel: [3] },
	{ n: "Large", rel: [2] },
	{ n: "Standard", rel: [5] },
	{ n: "Slim", rel: [4] }
];

var dists = [
	{ n: "1", rel: [1] },
	{ n: "2", rel: [0, 2] },
	{ n: "3", rel: [1, 3] },
	{ n: "4", rel: [2, 4] },
	{ n: "5", rel: [3, 5] },
	{ n: "6", rel: [4] }
];

var baits = [
	{ n: "Worm", rel: [1, 7] },
	{ n: "Maggot", rel: [2, 0] },
	{ n: "Cricket", rel: [3, 1] },
	{ n: "Locust", rel: [4, 2] },
	{ n: "Green M", rel: [5, 3] },
	{ n: "Grey M", rel: [6, 4] },
	{ n: "Crayfish", rel: [7, 5] },
	{ n: "Shrimp", rel: [0, 6] },
];

var hookhints = [
	{ n: "--", opts: null },
	{ n: "Standard", opts: [4] },
	{ n: "Slim", opts: [5] },
	{ n: "Double", opts: [2] },
	{ n: "Large", opts: [3] },
	{ n: "Bone/Wood", opts: [0, 1] },
	{ n: "Bone", opts: [0] },
	{ n: "Wood", opts: [1] }
];

var disthints = [
	{ n: "--", opts: null },
	{ n: "1 - 2 (close)", opts: [0, 1] },
	{ n: "3 - 4 (medium)", opts: [2, 3] },
	{ n: "5 - 6 (far)", opts: [4, 5] },
	{ n: "1", opts: [0] },
	{ n: "2", opts: [1] },
	{ n: "3", opts: [2] },
	{ n: "4", opts: [3] },
	{ n: "5", opts: [4] },
	{ n: "6", opts: [5] }
];

var baithints = [
	{ n: "--", opts: null },
	{ n: "Worm", opts: [0] },
	{ n: "Maggot", opts: [1] },
	{ n: "Cricket", opts: [2] },
	{ n: "Locust", opts: [3] },
	{ n: "Green M", opts: [4] },
	{ n: "Grey M", opts: [5] },
	{ n: "Crayfish", opts: [6] },
	{ n: "Shrimp", opts: [7] },
];

var locationhints = [
	{ n: "--", opt: -1 },
	{ n: "Docks", opt: 0 },
	{ n: "Lake", opt: 1 },
	{ n: "River", opt: 2 },
	{ n: "Beach", opt: 3 }
];

var nhooks = hooks.length;
var ndists = dists.length;
var nbaits = baits.length;

function tackleselect(tackleobj, selected) {
	var opts = {};
	for (var a in tackleobj) { opts[a] = tackleobj[a].n; }
	return elselect(opts, selected);
}

/* ---------- automatic big fish / assist reading from the game's stats box ---------- */
var FFStats = { img: null, pos: null, templates: {"big":{"0":[43,112,70,106,56,0,0,116,10,0,0,120,0,0,116,0,0,0,92,20,0,101,0,0,0,76,39,0,96,0,0,0,71,49,0,104,0,0,0,79,40,0,120,0,0,0,103,20,0,99,32,0,22,118,0,0,7,105,114,116,25,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"1":[0,0,0,47,121,53,0,0,0,63,89,69,45,0,0,0,3,0,62,49,0,0,0,0,0,68,49,0,0,0,0,0,70,49,0,0,0,0,0,70,49,0,0,0,0,0,68,50,0,0,0,0,0,68,49,0,0,0,0,0,70,49,0,0,0,0,0,0,0,0,40,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"2":[104,93,66,112,46,0,0,11,0,0,13,113,0,0,0,0,0,10,117,0,0,0,0,0,58,74,0,0,0,0,16,112,0,0,0,0,4,111,17,0,0,0,0,107,28,0,0,0,0,102,44,0,0,0,0,0,124,124,124,124,124,41,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"3":[5,114,84,65,110,60,0,0,0,0,0,2,122,0,0,0,0,0,13,118,0,0,0,21,38,97,31,0,0,0,80,89,86,14,0,0,0,0,0,0,118,0,0,0,0,0,0,103,16,6,0,0,0,24,119,0,33,114,110,112,106,23,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},"assist":{"0":[0,0,0,0,0,0,0,0,9,39,15,0,0,0,43,112,71,106,55,0,0,116,10,0,0,120,0,0,115,0,0,0,92,20,0,101,0,0,0,76,39,0,96,0,0,0,70,49,0,103,0,0,0,79,39,0,120,0,0,0,102,21,0,98,32,0,22,118,0,0,8,105,114,116,25,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"1":[0,0,0,0,0,0,0,0,0,8,2,0,0,0,0,45,121,55,0,0,0,63,88,69,45,0,0,0,0,0,62,48,0,0,0,0,0,68,49,0,0,0,0,0,68,49,0,0,0,0,0,68,49,0,0,0,0,0,68,49,0,0,0,0,0,68,49,0,0,0,0,0,70,49,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"2":[0,0,0,0,0,0,0,0,0,21,36,6,0,0,0,104,92,68,112,43,0,0,11,0,0,14,113,0,0,0,0,0,9,117,0,0,0,0,0,57,74,0,0,0,0,14,112,0,0,0,0,3,111,19,0,0,0,0,107,29,0,0,0,0,102,43,0,0,0,0,37,124,124,124,124,124,39,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"3":[0,0,0,0,0,0,0,0,25,36,8,0,0,0,114,83,66,111,58,0,0,0,0,0,3,122,0,0,0,0,0,12,118,0,0,0,24,38,97,31,0,0,0,80,89,87,14,0,0,0,0,0,0,118,0,0,0,0,0,0,103,16,0,0,0,0,24,119,0,0,114,110,112,106,23,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"4":[0,0,0,0,0,0,0,0,0,0,0,16,5,0,0,0,0,14,121,57,0,0,0,0,100,80,50,0,0,0,60,59,53,53,0,0,15,101,0,57,54,0,0,103,7,0,63,54,0,66,71,0,0,71,64,0,94,112,113,113,119,118,98,0,0,0,0,53,50,0,0,0,0,0,62,54,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"5":[0,0,0,0,0,0,0,6,21,24,21,10,0,0,81,102,90,90,61,0,0,91,16,0,0,0,0,0,102,0,0,0,0,0,0,114,73,74,53,0,0,0,27,13,21,76,105,0,0,0,0,0,0,106,17,0,0,0,0,0,98,19,0,4,0,0,23,118,0,0,108,112,111,107,21,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"6":[0,0,0,0,0,0,0,0,0,11,33,25,0,0,0,84,100,63,51,0,0,65,77,0,0,0,0,0,118,0,0,0,0,0,0,119,13,87,83,23,0,0,121,58,0,14,115,2,0,115,0,0,0,68,39,0,119,0,0,0,68,44,0,84,42,0,0,111,4,0,0,89,111,115,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}} };
A1lib.imageDataFromUrl("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAAAOCAYAAACIGYoLAAADBElEQVR4nO1WXUiTURh+zjfncoWFmSAJRRcJQVkUZZhQkoUXDroqQyJLIYgmlJVTtIvCKaj9qf36EwyTdAmpQULWUNRZamg6nT85nJFt07kmrXlxukh03/Z9fjOMvNhzd57zPO/7fOeclw3wYfVBoy6g/zvD38IPACqLM2hwUCAAYP/ucPTpDbDPOsAQgtiE62SlmoWGBK1UKV7UVdyk8WezViwzL0w91cu69RePsrzW65vLV8WLqnl8Y9k5/DwYwn0Zjc9z6fZtYRAxDFo7+3Hywi1SkiOnR6P3wKBVUYdzDuHRSQQAdJoyyhACqVQClboJCuVT8qc0/0XrNKWUYRhIA9iesoI0eiQqAk7nHCQSf2w9kMjifznnsMaF7216QnfGpPBqSnLkNOZQBCszX62OhiKqHzUi8VKuZ3BTb43HabfU3qbK9PMLfHlhGi0tuEIBoPXV3SVvx/xZvbDv7Yty9XxqfMjp4eP1LRWC3ja3zN1vHgjmYoQEALAjfAsUuaULp5p0OZ+ciIsCAIhES5eYsc1604LXs2njek4NHw9KBTUMw84cErxBMJPn6HGA62NFDPcB5WWmUFlsJPRfJmCZsmGtVCJYPy8zhcqORWJodALmKRukAYuezXsTSFVJBo2O3AV1QzPkWcXEna+pb0ZqdrHHeHijWY6OBa7Rm+p/6cFN99dSAGivu8faG9OqWOvxj5WCo7eUxxXNtYWCPF8PV422/j7vqPH18Gr0BkeMrPWzO9doo6YTADDzg/3aHA4nax24TipY31vPwLARSsU5jw8ZHJmAMt2TZ2mGjciZ11htdl7dwLCRs5ZXo3cwXk7eVefTsNBgMAyDvsExyJKyCQAcP60gX7uq6NdJC/bFXSTGb2YMtVTQnw4n2rp0eN/Ws1iI51fP1dPepYOmvXdhz9ChotMzdkjEYkyarUi5Wkjc+e8WK5LTCoh7D4NWRadtdkj8xZg0WZE873XN/LalG6dkh2G1zUIs9oPJstjjw+siqhsax5nUvH//v8wHH3zgwm/MxpYDFYFMjwAAAABJRU5ErkJggg==").then(function (i) { FFStats.img = i; });

//returns {bigcaught, assists} (null for a number that isn't readable), or null if the box isn't visible
function ffReadStats(img) {
	var needle = FFStats.img;
	if (!needle) { return null; }
	var matches = function (p) {
		var d = img.toData(p.x, p.y, needle.width, needle.height).data, sum = 0, n = 0;
		for (var i = 0; i < d.length; i += 4) {
			if (!needle.data[i + 3]) { continue; }
			for (var c = 0; c < 3; c++) { sum += Math.abs(d[i + c] - needle.data[i + c]); }
			n += 3;
		}
		return sum / n < 12;
	};
	//check the last known position first, search the whole screen only if the box moved
	var ok = false;
	try { ok = !!FFStats.pos && matches(FFStats.pos); } catch (e) { }
	if (!ok) {
		var found = A1lib.findSubimage(img, needle);
		if (!found.length) { return null; }
		FFStats.pos = found[0];
	}
	var readRow = function (dy, set, bracketed) {
		var x0 = FFStats.pos.x + 76, y0 = FFStats.pos.y + dy, w = 49, h = 14;
		var data;
		try { data = img.toData(x0, y0, w, h).data; } catch (e) { return null; }
		var cols = [];
		for (var x = 0; x < w; x++) {
			cols[x] = false;
			for (var y = 0; y < h; y++) {
				var i = (y * w + x) * 4;
				if (data[i + 1] > 75 && data[i + 1] - data[i + 2] > 18) { cols[x] = true; }
			}
		}
		var start = cols.indexOf(true);
		if (start == -1) { return null; }
		if (bracketed) {
			//the digit sits just left of the ")", which is the last glyph on the row
			var e = cols.lastIndexOf(true);
			while (e > 0 && cols[e - 1]) { e--; }
			var k = e - 1;
			while (k >= 0 && !cols[k]) { k--; }
			start = k - 5;
		}
		if (start < 0 || start + 7 > w) { return null; }
		var best = null, bestscore = 12;
		for (var digit in set) {
			var t = set[digit], score = 0;
			for (var ty = 0; ty < h; ty++) {
				for (var tx = 0; tx < 7; tx++) {
					score += Math.abs(Math.max(0, data[(ty * w + start + tx) * 4 + 1] - 40) - t[ty * 7 + tx]);
				}
			}
			score /= t.length;
			if (score < bestscore) { bestscore = score; best = +digit; }
		}
		return best;
	};
	return { bigcaught: readRow(-28, FFStats.templates.big, true), assists: readRow(0, FFStats.templates.assist, false) };
}

/* ---------- big fish / assist counters ---------- */
var ffCounterEls = {};
function ffCountGet(key) {
	try {
		var v = parseInt(window.localStorage.getItem("ff_" + key), 10);
		return (isNaN(v) || v < 0) ? 0 : v;
	} catch (e) { return 0; }
}
function ffCountSet(key, value) {
	var c = ffCounterEls[key];
	if (!c || value == null) { return; }
	var v = Math.max(0, Math.min(c.max, value | 0));
	c.el.textContent = v + " / " + c.max;
	c.el.className = "countvalue" + (v == c.max ? " countdone" : "");
	try { window.localStorage.setItem("ff_" + key, String(v)); } catch (e) { }
}
function ffUpdateCounters(img) {
	var r = ffReadStats(img);
	if (!r) { return; }
	ffBigFishCount(r.bigcaught);
	ffIdleCounts(r);
	ffCountSet("bigcaught", r.bigcaught);
	ffCountSet("assists", r.assists);
}
function ffBuildCounters() {
	var defs = [
		{ key: "bigcaught", max: 3, label: "Big fish caught", title: "Read automatically from the brackets next to 'Total fish' in the game's stats box." },
		{ key: "assists", max: 6, label: "Assists", title: "Read automatically from 'Total assists' in the game's stats box." }
	];
	return eldiv("counterbar", defs.map(function (def) {
		var el = eldiv("countvalue:span", [""]);
		ffCounterEls[def.key] = { el: el, max: def.max };
		ffCountSet(def.key, ffCountGet(def.key));
		return eldiv("counter", { title: def.title }, [eldiv("countlabel:span", [def.label]), el]);
	}));
}

/* ---------- fish locations and tackle clues reported by players in the chat (needs chatbox.js) ---------- */
var ffChat = { on: true, readers: null, lastfind: 0, empty: 0, unreadable: [] };
try { ffChat.on = window.localStorage.getItem("ff_chat") != "0"; } catch (e) { }

//the chat font has nearly identical i, l and 1, so treat them as the same letter
function ffChatNormalize(str) { return str.toLowerCase().replace(/['"\u2019]/g, "").replace(/[i1|]/g, "l"); }
var ffChatWords = {};
var ffChatAdd = function (words, value) { words.split(" ").forEach(function (w) { ffChatWords[ffChatNormalize(w)] = value; }); };
fishtypes.forEach(function (name, i) { ffChatAdd(name + " " + name + "s", { fishtype: i }); });
locations.forEach(function (name, i) { ffChatAdd(name, { location: i }); });
ffChatAdd("dock", { location: 0 });
//tackle clues, the numbers are the options in hookhints, disthints and baithints
ffChatAdd("standard std normal", { hook: 1 });
ffChatAdd("slim small", { hook: 2 });
ffChatAdd("double", { hook: 3 });
ffChatAdd("large wide", { hook: 4 });
ffChatAdd("bone wood wooden metal", { hook: 5 });
ffChatAdd("close", { dist: 1 });
ffChatAdd("mid middle medium", { dist: 2 });
ffChatAdd("far", { dist: 3 });
ffChatAdd("worm worms", { bait: 1 });
ffChatAdd("maggot maggots", { bait: 2 });
ffChatAdd("cricket crickets crick cricks", { bait: 3 });
ffChatAdd("locust locusts", { bait: 4 });
ffChatAdd("greenmoth", { bait: 5 });
ffChatAdd("greymoth", { bait: 6 });
ffChatAdd("crayfish cray", { bait: 7 });
ffChatAdd("shrimp shrimps", { bait: 8 });
//the fisherman describes bait as a kind of animal with a colour
var ffChatBaitClues = [
	["wriggling", "red", "worm"], ["wriggling", "brown", "maggot"],
	["leaping|insects?", "brown", "cricket"], ["leaping|insects?", "green", "locust"],
	["fluttering|moths?", "green", "greenmoth"], ["fluttering|moths?", "gr[ea]y", "greymoth"],
	["shellfish", "gr[ea]y", "crayfish"], ["shellfish", "red", "shrimp"]
].map(function (c) {
	var kind = "\\b(?:" + c[0] + ")(?: creatures?| insects?)?", col = "(?:" + c[1] + ")\\b";
	return [new RegExp(kind + "[ ,:-]*" + col + "|\\b" + col + "[ ,:-]*" + kind + "\\b", "g"), " " + c[2] + " "];
});
//questions, guesses and denials are not reports
var ffChatDoubt = ["no", "not", "isnt", "never", "wrong", "or", "maybe", "where", "wheres", "which", "what", "any", "anyone"].map(ffChatNormalize);
//words without a space between them, like "troutlake"
var ffChatJoined = new RegExp(Object.keys(ffChatWords).concat(["on", "at", "in", "is", "the", "and"].map(ffChatNormalize)).sort(function (a, b) { return b.length - a.length; }).join("|"), "g");

/* exact tackle: a hook, one number and a bait, like "wood 2 loc". The order can be different */
var ffChatExact = (function () {
	var names = [
		["bone", "wood|wooden", "double", "large|wide", "standard|std|normal", "slim|small"],
		["worms?", "maggots?", "crickets?|cricks?", "locusts?|loc", "green ?moths?", "gr[ea]y ?moths?", "crayfish|cray", "shrimps?"]
	];
	var hook = "\\b(" + names[0].join("|") + ")\\b", bait = "\\b(" + names[1].join("|") + ")\\b";
	var num = "([1-6]|[li](?= ))";//a 1 can look like an l
	var sep = "(?:[ .,+/:;=-]|hooks?\\b|weights?\\b|w\\b|baits?\\b|with\\b)*";
	var orders = [[hook, num, bait], [hook, bait, num], [num, hook, bait], [num, bait, hook], [bait, hook, num], [bait, num, hook]];
	var find = function (list, word) { return list.findIndex(function (n) { return new RegExp("^(?:" + n + ")$").test(word); }); };
	return {
		reg: new RegExp(orders.map(function (o) { return o.join(sep); }).join("|"), "g"),
		hookbefore: new RegExp(hook + "[ ,/&+-]*(?:or |and )?$"),
		/** the words of a match -> [hook, dist, bait] */
		read: function (words) {
			var r = [-1, -1, -1];
			words.forEach(function (w) {
				if (/^[1-6li]$/.test(w)) { r[1] = /[li]/.test(w) ? 0 : w - 1; }
				else if (find(names[0], w) != -1) { r[0] = find(names[0], w); }
				else { r[2] = find(names[1], w); }
			});
			return r;
		}
	};
})();
/** the option in hookhints, disthints or baithints for exactly this item */
function ffExactHint(options, item) {
	return options.findIndex(function (o) { return o.opts && o.opts.length == 1 && o.opts[0] == item; });
}

/**
 * "[12:00:00] Name: trout and bass lake, cod beach far" -> [{fishtype, location, hook, dist, bait}] with only the things that are mentioned
 * Exact tackle without a fish gives {exact: [hook, dist, bait], location}, these are the numbers of the items and not of the hint options
 * The result is empty if it is not clear what belongs together
 */
function ffParseChat(text) {
	//skip timestamp and channel name, then the sender. Lines without a sender are game messages
	var m = text.replace(/^.{0,3}(?=\[\d\d:\d\d:\d\d)/, "").replace(/^\s*(\[[^\]]*\]\s*)+/, "").match(/^[^:]{1,40}:(.*)$/);
	if (!m || m[1].indexOf("?") != -1) { return []; }
	var exact = [];
	var msg = m[1].toLowerCase().replace(/['"\u2019]/g, "")
		//"grey m" and "green m", like the names in this app
		.replace(/\b(green|gr[ea]y)[ .-]?m(oth)?s?\b/g, "$1 moth")
		.replace(ffChatExact.reg, function (match) {
		var all = arguments[arguments.length - 1], at = arguments[arguments.length - 2];
		var before = all.slice(0, at), after = all.slice(at + match.length);
		//"bone/wood 5 worm" and "5-6 bone worm" are not exact
		if (ffChatExact.hookbefore.test(before)) { return match; }
		if (/^[1-6]/.test(match) && /[0-9] ?(-|\/|&|,|or|to|and)? ?$/.test(before)) { return match; }
		if (/[1-6]$/.test(match) && /^ ?(-|\/|&|,|or|to|and)? ?[0-9]/.test(after)) { return match; }
		exact.push(ffChatExact.read(Array.prototype.slice.call(arguments, 1, -2).filter(function (w) { return w; })));
		return " exact" + "abcdefgh"[exact.length - 1] + " ";
	});
	//"loc" is short for locust, but also for location
	if (!new RegExp("\\b(dock|" + locations.join("|").toLowerCase() + ")\\b").test(msg)) { msg = msg.replace(/\bloc\b/g, "locust"); }
	msg = msg.replace(/\bnot (too|that|so|very) far\b/g, " mid ")
		.replace(/\b(nott?|no|wont|dont|doesnt)( need)?( too| very| that)? ?much weights?\b/g, " close ")
		.replace(/\b(lots?( of)?|many|max) weights?\b/g, " far ").replace(/\ba? ?few weights?\b/g, " mid ")
		.replace(/(^|[^0-9])[1l] ?(-|\/|&|,|or|to|and)? ?2(?![0-9])/g, "$1 close ")
		.replace(/(^|[^0-9])3 ?(-|\/|&|,|or|to|and)? ?4(?![0-9])/g, "$1 mid ")
		.replace(/(^|[^0-9])5 ?(-|\/|&|,|or|to|and)? ?6(?![0-9])/g, "$1 far ")
		.replace(/\bbone or wood/g, "bone wood")
		//"w/b" and "w/d" are short for wood/bone
		.replace(/(^|[^a-z0-9\/])(w ?(\/|&|\+|-|or) ?[bd]|b ?(\/|&|\+|-|or) ?w)(?![a-z0-9\/])/g, "$1 bone wood ");
	ffChatBaitClues.forEach(function (c) { msg = msg.replace(c[0], c[1]); });
	var words = ffChatNormalize(msg).split(/[^a-z]+/);
	if (words.some(function (w) { return ffChatDoubt.indexOf(w) != -1; })) { return []; }
	var found = [];
	words.forEach(function (w) {
		var e = /^exact[a-h]$/.test(w) && exact["abcdefgh".indexOf(w[5])];
		if (e) {
			found.push({ hook: ffExactHint(hookhints, e[0]), dist: ffExactHint(disthints, e[1]), bait: ffExactHint(baithints, e[2]), exact: e });
			return;
		}
		var parts = ffChatWords.hasOwnProperty(w) ? [w] : w.replace(ffChatJoined, "") == "" ? w.match(ffChatJoined) || [] : [];
		parts.forEach(function (p) { if (ffChatWords.hasOwnProperty(p)) { found.push(ffChatWords[p]); } });
	});
	var isfish = function (f) { return f.fishtype != null; };
	var nfish = found.filter(isfish).length;
	if (!nfish) {
		//what other players caught is useful too when they don't say with which fish
		var places = found.filter(function (f) { return f.location != null; });
		return found.filter(function (f) { return f.exact; }).map(function (f) {
			return places.length == 1 ? { exact: f.exact, location: places[0].location } : { exact: f.exact };
		});
	}
	if (nfish == found.length) { return []; }
	//split the message in parts about one or more fish: "trout lake", "lake: trout" or, with only one fish, "slim trout lake"
	var parts = [];
	if (nfish == 1) { parts = [found]; }
	else {
		var fishfirst = isfish(found[0]);
		if (!fishfirst && found[0].location == null) { return []; }
		var starts = function (f) { return fishfirst ? isfish(f) : f.location != null; };
		found.forEach(function (f, a) {
			if (starts(f) && (a == 0 || !starts(found[a - 1]))) { parts.push([]); }
			parts[parts.length - 1].push(f);
		});
	}
	var result = {};
	for (var a = 0; a < parts.length; a++) {
		var fish = parts[a].filter(isfish);
		if (!fish.length || fish.length == parts[a].length) { return []; }
		var info = {};
		for (var b = 0; b < parts[a].length; b++) {
			for (var key in parts[a][b]) {
				if (key == "fishtype" || key == "exact") { continue; }
				if (key in info && info[key] != parts[a][b][key]) { return []; }
				info[key] = parts[a][b][key];
			}
		}
		for (var b = 0; b < fish.length; b++) {
			var r = result[fish[b].fishtype] = result[fish[b].fishtype] || { fishtype: fish[b].fishtype };
			for (var key in info) {
				if (key != "location" && fish.length > 1) { continue; }//every fish has its own tackle
				if (key in r && r[key] != info[key]) { return []; }
				r[key] = info[key];
			}
		}
	}
	return Object.keys(result).map(function (f) { return result[f]; }).filter(function (r) { return Object.keys(r).length > 1; });
}

/** turns chat lines into reports, long messages that are wrapped over several lines are joined first */
function ffChatReports(lines) {
	var timed = lines.some(function (l) { return Chatbox.default.getMessageTime(l.text) != -1; });
	var messages = [];
	lines.forEach(function (l) {
		var isnew = timed ? Chatbox.default.getMessageTime(l.text) != -1 : /^[^:]{1,40}: /.test(l.text);
		if (isnew) { messages.push(l.text); }
		else if (messages.length && l.text) { messages[messages.length - 1] += " " + l.text; }
	});
	return messages.reduce(function (all, msg) {
		var r = ffParseChat(msg);
		if (r.length) { qw("report from chat: " + msg); }
		return all.concat(r);
	}, []);
}

/* ---------- reader for the current chat font ----------
 * The game draws the chat in Noto Sans (11px) with letters 1px closer together at some places than at others, and
 * the chat background can be see-through. chatbox.js expects fixed letter widths and an exact label, so it can't read this.
 * ffChatFont: character -> [width, 13 rows of brightness (0-f) per column, starting 9 rows above the baseline] */
var ffChatFont = {"A":[7,"000000006d000000003ae800000007db870000000ec0017000000005da88000000000009e81000000000003c0000000000000000"],"B":[7,"000000000000000dfffffff00000e006200d00000e009300e00000c00b601e000006fd9c8da00000010006400000000000360000"],"C":[7,"0000254200000000afdcfb2000008c00007a00000e000000f00000f000000d00000e000000e000005002562500000005fbae6000"],"D":[8,"000000000000000dfffffff00000d000000d00000d000000e00000c000000e000005b0000a70000008fccfa000000000110000000000000161000"],"E":[6,"000000000000000eeeeeeee00000c00c000c00000c00c000c00000c00c000c00000500300050000000000000000"],"F":[6,"066080000000001dfffffff00000e000a00000000e003b00000000e003b000000007003622000000005eece6100"],"G":[8,"00001442000000008ecbea0000006a00008700000c000000c00000c000600c00000d000c00c00000b000dbcc00000000030100000000000000000"],"H":[8,"000000001001000dfffffff000001006200000000000930000000000093000000001009300000000dfffffff00000100000000000000015520000"],"I":[4,"006000000600000e9aaaaae00000d344444c00000300000020000000000000000"],"J":[3,"00000000002f000effffffff6000000000000000001677610000"],"K":[7,"000000000000000eeeeeeee00000100870000000000acd200000001b703d6000000c50000aa00000400000050000000000000000"],"L":[6,"000000000000000dfffffff000001000000e000000000000f000000000000f000001011111800001f1dfffff000"],"M":[10,"000000000000000deefffff000009d60000000000003cc60000000000006ea00000000028d600000006da300000009d70000000000ceeeeeee00000000000400000000701d8e000"],"N":[8,"000000000000000dfffffff000007e3000000000000ac2000000000003e70000000000009d3000009aaaaadf00000422222210000000004400000"],"O":[9,"0000245200000001afdcfb2100009b00006a00000f000000e00000f000010d00000d000002f000005e6336e700000029eeb300000000900000000003efffffa000"],"P":[7,"000000000000000dfffffff00000e000d00000000e000e00000000b306b000000003efe00000c000000000012f000effffffff60"],"Q":[9,"0000244200000001aecbea1000009900007800000d000000c00000c000000d00000c000002dd40005c5336d51d000039dda3002000000000000000000000000000"],"R":[7,"000000000000000dfffffff00000e000b00000000d000d00000000a207ce50000002efc00bc000000000140200000004eece4000"],"S":[6,"0002300005000006dcb000e00000d00b100c00000e004a00d00000c000c8aa00000100003300000000000000000"],"T":[6,"00d000000000000e000000000000e477777700000e788888800000e000000000000e00000000000000113321000"],"U":[8,"000000000000000fffffea10000000000059000000000000c000000000000c000000000006a00000eeeeeeb000000100000000000000000000000"],"V":[7,"00c72000000000037dc61000000000018db500000000004be00000005aea40000009eb5000000000600000000000000000000000"],"W":[10,"00b84000000000046cfc73000000000006ef000000027cea2000008ed8100000000ae820000000000018ec7200000000004ef00000159dfb5000000ec7000000000010000111000"],"X":[6,"007000001a000009c3006d60000002c8b90000000005ed100000002b901c9100000d400005d0000010000001000"],"Y":[6,"00b4000000000004cc3000000000001da66600000002ad8990000019e6000000000d80000000000010015620000"],"Z":[6,"005000002800000c00007de00000c003ca0b00000c08d400c00000ec90000c00000b100000a0000000000000000"],"a":[6,"00000000600000000701d8e0000000c0530b0000000d0800b00000009ceaea00000000000100000000110000000"],"b":[7,"001111111100005fffffffd00000007000090000000d0000c0000000d0003e00000003dfff400000001000000000000bfffff000"],"c":[5,"000000110000000005fbae60000000e0000d0000000e0000d0000000b0000b0000010101111000"],"d":[7,"000001320000000006fbae80000000e0000d0000000d0000c000002296326900005eeeddeed000000000010000000003a6594000"],"e":[6,"000000220000000005eece50000000d0600d0000000d0910c0000000a8c10e00000000480050000000000000000"],"f":[4,"0000800000000008dfddddd00005b0c00000000066080000000001dfffffff000"],"g":[7,"000000110000000006fbae70760000e0000d0490000d0000c039000076336a0c50000cddeedc70001110000000005ffffffff000"],"h":[7,"001180000000005ffffffff00000006000000000000d000000000000e0111100000005cffff000000000110000000005eece6000"],"i":[3,"001010111100000f0dfffff00000000000000000000cfeeea000"],"j":[3,"001011111117900f0dffffffd100001000000000000ceeef9000"],"k":[6,"001110000000005ffffffff000000000a60000000001d7d700000000c5009c000000030451400000005eece6000"],"l":[3,"000000000000004feeeefee00000000000000000000e61d8f000"],"m":[10,"00001100110000000cfffff00000009000000000000d000000000000d5555500000004eaaaa0000000c000000000000e000000000000cb999900000000134440000000110000000"],"n":[7,"00001000000000000cfffff00000009100000000000d000000000000e0111100000005cffff000000000000000000005ebae5000"],"o":[7,"000000440000000005fbae60000000d0000d0000000e0000c0000000c3005d00000002affd100000001000000000000cffffd000"],"p":[7,"00001100000110000cfffffff90000a000080000000d0000c0000000e0003e00000004dfff4000001000230000000105eece6000"],"q":[7,"000002552000000006daad60000000d0000c0000000c0000c00000006632780220000ccccccccc00000000000000000000000000"],"r":[5,"00001000000000000bfffff00000008500000000000e00000000000050100000000005bbab6000"],"s":[5,"00001500060000000c9e00d0000000d0820c0000000e03d2e00000006006a30000000100000000"],"t":[3,"0000900000000003efffffa0000000b0000c00000009011190000000beecea000"],"u":[7,"00002000000000000ceeef9000000000000d000000000000c00000001222790000000deeeee00000000000000000000beeaea000"],"v":[6,"0000c81000000000026ec50000000000008f0000000005be700000009fb300000000060120000000005eece6000"],"w":[9,"0000b82000000000036bfb700000000001bf00000005aea400000000ed20000000000008ec700000000003bf00000009ee93000000006000000000000375573000"],"x":[6,"00005000070000000ba12b9000000005dd40000000019bc600000000d7007c00000003000030000000000000000"],"y":[6,"0000b60000018000027e920077000000019ddb00000003ad700000008eb300000000050120000000003ddbe4000"],"z":[5,"00005000180000000c005de0000000c09b1b0000000dc700c0000000a000090000000000000000"],"0":[6,"0001667620000006fb889e700000e000000d00000e000001e000006ea889e800000003675000000000600000000"],"1":[6,"0000000000000000b300000000008b01222200000cddddddd000000000000000000000000000000002000000000"],"2":[6,"120100001804000a50002df00000e0003e4e00000e005e30f000005ffc000f00000000000060000032000017000"],"3":[6,"003200001700000c303200e00000e008500d00000e01b801e000006ff6bae800000000003000000000000000000"],"4":[6,"0000005e3000000001abc000000004d50900000009d403c5300000aaabbfbb00000000007000000000000000000"],"5":[6,"000011001400000cfff100e00000e00c000c00000e00c000e00000d005eae900000000023100001400000000050"],"6":[6,"0000256500000001cece9e600000a70a000d00000e00d000d00000d00997bb00000000036400001400000000050"],"7":[6,"006000000000000c000000400000c00006cc00000c017da2000000d8d8000000000b40000000000000000000000"],"8":[6,"0002100650000007dd5b9a800000c00c700c00000c00b600c00000a8a8c47b00000153018800000000000000000"],"9":[6,"0003750000000007e9ba00a10000e000c00d00000e000d04d000005d8ccae200000003651000001400000000050"],".":[3,"0000000000000000000005f00000000000000000000000000000"],",":[3,"0000000003430000000003d60000000000000000000000000000"],":":[3,"00000000000000000f6005f10000004000130000000000010000"],";":[3,"00002100036700000db000d82000001000000000000000000000"],"!":[3,"001100000100000ffedba1e00000100000000000000000000000"],"?":[6,"001000000000000b300000200000d001a94f10000d32b6002000004cd6000000000000000000000000000000000"],"'":[2,"000000000000000ba7000000000072000000000"],"\"":[4,"004310000000000b9700000000003000000000000b97000000000000000000000"],"(":[4,"0000234310000028ddbabec6002c610000038a000000000000100000000000000"],")":[4,"11000000000201c83000014aa0017cedcdea50000000221000000000000000000"],"[":[4,"00000000000002eeeeeeeeeeb03a000000000c0120100001804000a60002df000"],"]":[4,"14000000000503b233333333d02cbcccccccca000000000000000000000000000"],"/":[5,"000000000035000000026adb6000159dc8400002cc841000000011000000000000000000000000"],"-":[4,"0000005100000000000b300000000000b30000000000021000000000000000000"],"+":[6,"0000005000000000000c000000000044d240000000088e780000000000c00000000000090000000000000000000"],"&":[8,"0000001540000003a71cac800000c58e700c00000d01db00d00000abd26b3b00000010008f30000000009d9a00000000060070000000000000000"],"*":[7,"000110000000000086120000000014ad700000003dcf6000000000058a8000000000760100000000000000000000000000000000"],"=":[6,"000005050000000000c0c0000000000c0c0000000000c0c0000000000c0c0000000000808000000000000000000"],"%":[9,"0001551000000000b77b000000000b10b02a0000005cc67b3000000003b60000000019a5aa5000000a40b22b100000000a65c10000000016720000000000000000"],"#":[7,"000002061000000001a0a6800000059ebd7400000064a0a2300000014daeb8000000a8b2a1000000001804000000000000000000"],"@":[10,"00000354100000003c978c7000003c10000940000a22dbc62a0000c0c100b0c0000c0c01680c0000c0acbc5090000580000b00000006b99c5000000000110000000000000000000"],"_":[5,"00000000000c000000000000c000000000000c000000000000c000000000000b00000000000000"],"~":[6,"00000060000000000039000000000003a000000000000c100000000000a20000000000160000000000000000000"],"<":[6,"0000005000000000003e50000000000a3b0000000003909400000000b202a000000016000600000000000000000"],">":[6,"00015000500000000b202b0000000049084000000000a2b00000000003d50000000000060000000000000000000"]};
function ffFontGlyphs(font) {
	return Object.keys(font).map(function (chr) {
		return { chr: chr, w: font[chr][0], px: font[chr][1].split("").map(function (c) { return parseInt(c, 16) / 15; }) };
	});
}
/** the same font at 15px, for a larger chat font size in the game. 17 rows, starting 12 rows above the baseline */
var ffChatFontBig = {"A":[10,"000000000016c0000000000004aee800000000017dfd50000000005afd79a000000000be83008a0000000006de9408a000000000004afdcb000000000000017cfc61000000000000039ee00000000000000016000000000000000000000"],"B":[10,"000000000000000000068888888888000000adcccfcccdf000000a7002f0002f000000a7002f0002f000000a8003f1003f0000007c108e4007d0000002eede5e89f70000000388208dd8000000000000000000000000000000000000000"],"C":[10,"0000000110000000000005cfffd81000000009fb7569ed20000004f5000002da000000a900000005e000000d500000001f200000d500000001f200000b800000003f0000007900000004700000000000000000000000000000000000000"],"D":[11,"000000000000000000068888888888000000adcccccccdf000000a700000002f000000a700000002f000000a800000004e0000007c00000008b0000002f7000004f500000006fc767afa0000000004beffc60000000000000000000000000000000000000000"],"E":[8,"000000000000000000068888888888000000aeccdfcccdf000000a7003f0003f000000a7003f0003f000000a7003f0003f000000a7003f0003f00000053000300017000000000000000000000"],"F":[8,"000000000000000000068888888888000000aeccceecccc000000a7000a70000000000a7000a70000000000a7000a70000000000a7000a7000000000053000210000000000000000000000000"],"G":[11,"0000000110000000000004bfffd81000000007fb6569ec10000003f6000002d90000009a00000006e000000c600000002f100000d500097001f200000c6000a8002f1000009a000ac88ae000000350008cccc800000000000000000000000000000000000000"],"H":[11,"0000000000000000000688888888880000008cccdfccccc00000000003f0000000000000003f0000000000000003f0000000000000003f0000000000000003f000000000007bbbbfbbbbb0000007aaaaaaaaaa00000000000000000000000000000000000000"],"I":[5,"0041000000005000000a622222222e000000affffffffff000000a733333333f00000051000000006000000000000000000000"],"J":[4,"000000000000007c00069999999999af70008bbbbbbbbbba6000000000000000000000000000000000000"],"K":[9,"0000000000000000000688888888880000008cccceecccc00000000004e400000000000005efa1000000000006e54ed30000000008e4001bf600000008e3000007fa0000008200000003d000000000000000010000"],"L":[8,"0000000000000000000688888888880000008ccccccccdf0000000000000003f0000000000000003f0000000000000003f0000000000000003f00000000000000017000000000000000000000"],"M":[14,"000000000000000000068888888888000000aebabbbbbbb0000006dea4000000000000004afd82000000000000016cfb61000000000000029fe00000000000039ed700000000017ce940000000004afc610000000000aea53333333000000affffffffff0000002222222222200000000000000000000000000000000000000"],"N":[11,"000000000000000000068888888888000000afbaabbbbbb0000002cf70000000000000006ec3000000000000002bf81000000000000006ed4000000000000001af91000000355555548fd000000aeeeeeeeeee00000000000000000000000000000000000000"],"O":[12,"0000000110000000000006cfffd8100000000bfa6569ed10000006e3000001c9000000b800000004e000000d500000001f200000d500000001f100000aa00000006d0000003f7000004e700000006feb9adf900000000028bcb940000000000000000000000000000000000000000"],"P":[9,"000000000000000000068888888888000000adcccdecccc000000a70005c0000000000a70006c00000000009a0008a00000000005f525e500000000000afff90000000000000352000000000000000000000000000"],"Q":[12,"0000000110000000000006cfffd8100000000bfa6569ed10000006e3000001c9000000b800000004e000000d500000001f200000d500000001f700000aa00000006ef800003f7000004e75f700006feb9adf900470000028bcb940000000000000000000000000000000000000000"],"R":[9,"000000000000000000068888888888000000adccceecccc000000a7000890000000000a700099000000000099000af81000000006e426e6ed500000000bfff6019fb0000000034200003c000000000000000000000"],"S":[8,"00001100000220000001bff900006d0000008d56e70002f100000c6007e0001f200000d5001e5002f100000c70009d107d0000008b0002eedf500000011000027730000000000000000000000"],"T":[8,"0096000000000000000a7000000000000000a7000000000000000ab888888888000000aeddddddddd000000a7000000000000000a7000000000000000a7000000000000000210000000000000"],"U":[11,"00000000000000000007aaaaaaa7100000007bbbbbbbee3000000000000000ac0000000000000003f1000000000000001f2000000000000003f100000000000001bb0000008bbbbbbbed20000006999999961000000000000000000000000000000000000000"],"V":[9,"00993000000000000006cfd82000000000000038dfc61000000000000049efb5000000000000007ef0000000000049efb50000000038dfc61000000006dfd820000000000099300000000000000000000000000000"],"W":[14,"00784000000000000007dfeb7300000000000026aefea6200000000000026bff0000000000149dfc8000000026beea62000000009fc840000000000007eea62000000000000049dfc83000000000000037cfd900000000000037bff0000000037befd9510000008efea62000000000077300000000000000000000000000000"],"X":[9,"0051000000019000000ad4000005ec00000018fa102be60000000003ce8ea1000000000001dfb1000000000005db5dd5000000002ae60008fb2000000ab2000002cf00000030000000006000000000000000000000"],"Y":[8,"00850000000000000007fc40000000000000029fb3000000000000003afa666600000000003cfeeee000000002afa2000000000029fb3000000000000ac400000000000000300000000000000"],"Z":[9,"0032000000026000000a80000007ef000000a800002ce9f000000a80007eb23f000000a802ce6003f000000a87eb20003f000000afe6000003f0000009a20000003f00000000000000000000000000000000000000"],"a":[8,"00000000014300000000003101dff9000000000d408b25f100000002e00b400e200000003e00c202e000000001f62d23b50000000007ffffffd00000000001333333000000000000000000000"],"b":[9,"0000000000000000004bbbbbbbbbbb000003999afb99cf7000000000c400006b000000002e000000f100000002f100001f100000000da2003bc0000000003dffffd200000000000466300000000000000000000000"],"c":[7,"000000002200000000000019effe91000000000ad6336e9000000001f300003f100000003f000000f200000002f200002f10000000082000037000000000000000000000"],"d":[9,"00000001220000000000001affffa1000000000bd6336db000000002f200002f100000002e000000f100000000d300003d0000026668e8668e6000005eeeeeeeeeee00000000000000000000000000000000000000"],"e":[8,"000000002200000000000019effe80000000000ad5d66e8000000001f10c404e000000003e00c400f200000001e40c401f1000000007fbe404d000000000049a2023000000000000000000000"],"f":[5,"0000080000000000000046f6555555000001dfefeeeeeee000006c10f0000000000007900f0000000000004700000000000000"],"g":[9,"00000000220000000000001affff91008200000bd6336db00b700002f200002f108900002e000000f107900000d300003d00b8000006e8557d86af300000eeeeeeeeeb400000000000000000000000000000000000"],"h":[9,"0000000000000000004bbbbbbbbbbb000003999afb99999000000000b5000000000000002e0000000000000002e0000000000000000ea4444440000000004dffffff00000000000111111000000000000000000000"],"i":[4,"0000000000000000000b70bbbbbbbb0000009509999999900000000000000000000000000000000000000"],"j":[4,"0000000000000008900b70bbbbbbbbbbf5009509999999999500000000000000000000000000000000000"],"k":[8,"0000000000000000004bbbbbbbbbbb000003999999be999000000000004e800000000000005e9f9000000000006e404dc2000000000e40001be00000000030000007000000000000000000000"],"l":[4,"0000000000000000004bbbbbbbbbbb0000039999999999900000000000000000000000000000000000000"],"m":[14,"0000000000000000000000bbbbbbbb0000000008fb99999000000000c4000000000000002e0000000000000002f2000000000000000dea999990000000003fcbaaaa000000000c5000000000000002e0000000000000002f1000000000000000dc8777770000000002acccccc00000000000000000000000000000000000000"],"n":[9,"0000000000000000000000bbbbbbbb0000000008fb99999000000000b5000000000000002e0000000000000002f0000000000000000ea4444440000000004dffffff00000000000111111000000000000000000000"],"o":[9,"000000002200000000000019effe80000000000ad6336e8000000001f200003e000000003e000000f200000001f200002f100000000ac5225d90000000001affff9100000000000143100000000000000000000000"],"p":[9,"0000000000000000000000bbbbbbbbbbb7000008fb99cfa999600000c500006b000000002e000000f100000002f100001f100000000db2003bc0000000003dffffd200000000000466300000000000000000000000"],"q":[9,"00000001220000000000001affffa1000000000bd6336db000000002f200002f100000002e000000f100000000d300003c0000000006e8668e8666300000eeeeeeeeeee90000000000000000000000000000000000"],"r":[6,"0000000000000000000000bbbbbbbb0000000006ed99999000000000a9000000000000002f1000000000000002d1000000000000000000000000000"],"s":[7,"00000032000220000000008ff6004d000000001f36e100f100000003e00d600e200000002e007d12f000000000e401dde900000000020002760000000000000000000000"],"t":[5,"0000090000000000000038f999998200000009bfbbbbbdd000000000f000001f200000000f000000f100000000000000010000"],"u":[9,"0000000000000000000000cccccc92000000000888888dc0000000000000002f1000000000000000f1000000000000003d000000000555557e6000000000ffffffff00000000000000000000000000000000000000"],"v":[8,"00000c61000000000000009efa4000000000000005afd82000000000000016cf00000000000016bfb00000000005afd820000000000efa4000000000000061000000000000000000000000000"],"w":[12,"00000a6200000000000000aefd95100000000000037aefb000000000000038df000000000049eea51000000000ed951000000000000cfc83000000000000016bfe95000000000000017df000000000026aefc8000000000dfea610000000000073000000000000000000000000000"],"x":[8,"0000040000006000000000f80001ae0000000004dc24dc2000000000019ef70000000000001aee8000000000005eb23dc3000000000f700019f00000000030000005000000000000000000000"],"y":[8,"00000c61000000067000009ee92000008900000016cfb5006e500000000028deee700000000016bfc61000000005afe830000000000efa5000000000000071000000000000000000000000000"],"z":[7,"0000020000016000000000f00004df000000000f0008e7f000000000f03cc30f000000000f7e9100f000000000fe40000f00000000051000007000000000000000000000"],"0":[8,"000002444200000000007dfffffe810000007e7321136da000000c600000002f100000d500000001f2000008d3000002ad0000001afecccdfd300000000268887400000000000000000000000"],"1":[8,"00000000000000000000071000000000000007d100000000000004e411111111000000bffffffffff000000233333333330000000000000000000000000000000000000000000000000000000"],"2":[8,"00010000000140000002d1000002df00000099000003ebf000000c500004e73f000000c60005e603f0000008e76be5003f00000009ee920003f00000000000000016000000000000000000000"],"3":[8,"00020000000340000005e00000005e000000a8001b0001f100000d4002f0000f200000c6005f3002f1000008d67e8a11ac0000001afe61dffe300000000000015510000000000000000000000"],"4":[8,"000000003c700000000000008ed9000000000003cb29900000000008e60099000000003cb20009900000000becddddeedd0000005666666cb6600000000000009900000000000000000000000"],"5":[8,"0000000000000000000589ab70006c000000bda8ba0002f100000b800890000f200000b8008a0002f100000b8004f401ac00000075000afefe300000000000046510000000000000000000000"],"6":[8,"0000001232000000000017dffffd700000001cd75c636d90000007c10880003f100000c600a60000f200000d4008b0006e00000094002edbdf500000000000178720000000000000000000000"],"7":[8,"0043000000000000000b8000000000000000b800000004b000000b8000016dfa000000b80028ee820000000b84afc60000000000befa300000000000067100000000000000000000000000000"],"8":[8,"000000000231000000008db309ffe40000007d79e9d429d000000c5009f3001f200000d4006f3000f2000009b35eac106e0000002dfe60cedf600000000210006730000000000000000000000"],"9":[8,"000013200000000000009fffc200060000008d413bb000e200000c50002f000f200000c50002e005d0000008d2009616e60000000afddedfe6000000000268874000000000000000000000000"],".":[4,"00000000000000000000000000009d1000000000000009d10000000000000000000000000000000000000"],",":[4,"0000000000000360000000000000aff900000000000008710000000000000000000000000000000000000"],":":[4,"0000000000000000000001a600006a100000003fa0000bf20000000010000011000000000000000000000"],";":[4,"0000000000000030000001a600007cfc0000003fa0000aa40000000010000000000000000000000000000"],"!":[6,"0000000000000000000000000000000000007998766508b100000addcbaa90be2000000000000000000000000000000000000000000000000000000"],"?":[8,"000000000000000000059000000000000000a8000002046000000d50004ed0cf300000c7004e600240000006faaf60000000000005a9400000000000000000000000000000000000000000000"],"'":[5,"000000000000000000032100000000000000effd00000000000005421000000000000000000000000000000000000000000000"],"\"":[8,"000000000000000000032100000000000000effd00000000000005421000000000000087640000000000000edca00000000000000000000000000000000000000000000000000000000000000"],"(":[5,"0000000000000000000059ceeedc94000006eeb865568bfd6007d610000000016d702000000000000002000000000000000000"],")":[5,"00000000000000000782000000000028702bfb63100136bfb200039dffffffd940000000013443100000000000000000000000"],"[":[5,"00000000000000000366666666666666307ecccccccccccce70780000000000008704400000000000044000000000000000000"],"]":[5,"12000000000000210790000000000008707c888888888888c705bbbbbbbbbbbbbb500000000000000000000000000000000000"],"/":[6,"000000000000002200000000000159df70000000148cfea620000037bfeb730000004aefb7400000000005841000000000000000000000000000000"],"-":[5,"0000000041000000000000001f2000000000000001f2000000000000001f200000000000000051000000000000000000000000"],"+":[8,"0000000130000000000000006b0000000000000006b000000000000166ad6630000000002aaceaa60000000000006b0000000000000006b000000000000000360000000000000000000000000"],"&":[11,"0000000002300000000013100affe30000003efe58d43bc000000b926ff2002f100000d300bf7001f200000b939d5f604e0000003efd305f6b900000001200006fe10000000000014bef5000000000006f926f00000000000110007000000000000000000000"],"*":[9,"000000000000000000000b5000000000000000c61920000000000107add40000000003feef8000000000001437cea2000000000000a62c4000000000000e5000000000000000110000000000000000000000000000"],"=":[8,"00000031031000000000000d30d3000000000000d30d3000000000000d30d3000000000000d30d3000000000000d30d3000000000000d30d30000000000007207200000000000000000000000"],"%":[12,"000001200000000000001cfee5000000000006a004d000100000006a003d005d00000001cedf62bc40000000002317e70000000000003cb20000000000019d55bca300000003d812e647e100000033004b000d200000000001da8bd00000000000027871000000000000000000000"],"#":[10,"00000000053000000000000d1095000000000000d24cccf000000037affcd9310000000596e2095000000000000d12baad0000000158eeeea5200000006b8e3095000000000000d10740000000000004000000000000000000000000000"],"@":[14,"00000000210000000000006cfefe9100000001bc51003ad10000009a00021008a000002d108eff801e100007806c313d40b40000a50b3000950a50000a50c3003c10b40000870addef800e100004d034433c429000000b900000a5000000001bd877cb000000000003898400000000000000000000000000000000000000000"],"_":[6,"00000000000000a6000000000000000a6000000000000000a6000000000000000a6000000000000000a6000000000000000a6000000000000000210"],"~":[8,"00000001400000000000000099000000000000000c4000000000000000a80000000000000005e0000000000000000f2000000000000002e100000000000000540000000000000000000000000"],"<":[8,"0000000030000000000000006f200000000000000da800000000000007a2e1000000000001d20a7000000000007a003d00000000001e2000c6000000000360000360000000000000000000000"],">":[8,"0000230000130000000002e1000a8000000000098002e100000000002e1089000000000000981e20000000000001d7a000000000000008f300000000000000170000000000000000000000000"]};
/* The sizes that can be read. up is the number of rows above the baseline, line the height of a line in the chat, space the
 * smallest space and weight makes the differences of a large letter count the same as those of a small one */
//12.5px, the same letters as in the dialogue windows
var ffChatFontMiddle = {"A":[8,"000000016c0000000039eb60000016cdf20000009ea40f0000000dc610f000000004ae9f000000000017dd7200000000004af0000000000002000"],"B":[8,"00000000000000bbbbbbbbb0000f777f777f0000f000f000f0000f100f000f0000d504e303d00007fce6d8d80000046207b700000000000000000"],"C":[8,"0000132000000003cfffd5000003e93138f40000a8000007c0000e2000002e0000f1000001f0000d4000002d00006400000250000000000000000"],"D":[9,"00000000000000bbbbbbbbb0000f7777777f0000f0000000f0000f1000002e0000d4000005c00007c10002d700000bea9aea000000059a95000000000000000000"],"E":[7,"00000000000000bbbbbbbbb0000f777f777f0000f000f000f0000f000f000f0000f000f000f00007000300070000000000000000"],"F":[7,"00000000000000bbbbbbbbb0000f777f77770000f000f00000000f000f00000000f000f000000007000300000000000000000000"],"G":[9,"0000132000000003cfffd4000002e93128f4000099000008b0000d3000002e0000f100b001f0000e200f102e0000b600faabc00002100888840000000000000000"],"H":[10,"00000000000000bbbbbbbbb00007777f777700000000f000000000000f000000000000f000000000000f00000000ccccfcccc000055555555500000000000000000000000000000"],"I":[4,"05000000050000e6666666e0000fcccccccf0000a0000000a0000000000000000"],"J":[4,"00000000003e00cccccccccf70066666666530000000000000000000000000000"],"K":[8,"00000000000000bbbbbbbbb00007777e97770000000ae1000000001b9ae40000001c8007e700000d700003db000060000001a0000000000000000"],"L":[7,"00000000000000bbbbbbbbb000077777777f000000000001f000000000001f000000000001f00000000000070000000000000000"],"M":[12,"00000000000000bbbbbbbbb0000fc7555555000039ec6100000000005be93000000000028ed0000000005bd800000039ea40000006cd7200000000fc9999999000088888888800000000000000000000000000000"],"N":[10,"00000000000000bbbbbbbbb0000de6555555000019e6000000000004db2000000000019e6000000000004db200007777777ee000099999999900000000000000000000000000000"],"O":[10,"0000232000000005dfffd5000004f72127e40000b7000007b0000e2000002e0000e1000001f0000c5000005c00005e50005e5000007efefe7000000014541000000000000000000"],"P":[8,"00000000000000bbbbbbbbb0000f777f77770000f000f00000000e102d00000000b818a000000003efd2000000000020000000000000000000000"],"Q":[10,"0000232000000005dfffd5000004f72127e40000b7000007b0000e2000002e0000f1000001f3000c5000005ee4005e50005e56f0007efefe6006000014541000000000000000000"],"R":[8,"00000000000000bbbbbbbbb0000f777f77770000f000f00000000e101f60000000b818bcd5000004efd206eb00000120000190000000000000000"],"S":[7,"001200003300004efc1004c0000c61b8001e0000e103e001e0000e200c604c0000b6004ebe600002000037400000000000000000"],"T":[7,"0d000000000000f000000000000f000000000000fffffffff0000f333333330000f000000000000f000000000000100000000000"],"U":[10,"00000000000000cccccca5000005555557e5000000000005c000000000001e000000000002d00000000000a90000ddddddec1000055555530000000000000000000000000000000"],"V":[8,"0c7100000000006bfb5000000000027de94000000000038dd0000000016cea0000015bfc61000009ed82000000009400000000000000000000000"],"W":[12,"0b7200000000008bfd95100000000148cfc800000000048ee0000015aed8400000beb7200000000beb6200000000016aec83000000000158ed000000037bed900006aeea62000000c840000000000000000000000"],"X":[8,"06000000190000db20005d9000008e61ad400000003df90000000008dae50000003da104db20000e5000019e00001000000040000000000000000"],"Y":[7,"0b3000000000008e9100000000002ae8100000000003eeeee0000004cc544400003be6000000000e810000000000200000000000"],"Z":[7,"05000000270000f100006ef0000f1001ad4f0000f105e911f0000f19e4001f0000fda10001f0000c6000001e0000000000000000"],"a":[7,"00000004500000005205eda000000c20b21e000000e00c00e000000d30c0680000006fdfefb00000001344440000000000000000"],"b":[8,"0000000000000dddddddddd0004447c545c4000000d10001c000000e00000e000000b81018b0000002cfefc200000000242000000000000000000"],"c":[6,"00000242000000001bfefc2000000a91019a000000e10001e000000e10001e00000082000380000000000000000"],"d":[8,"00000242000000002cfefc2000000b81008b000000e00000e000000c20001d0004447c645c6000dddddddddd00000000000000000000000000000"],"e":[7,"00000242000000001bfffb1000000a81e09a000000e00e01e000000d20e00e0000006e9e03c00000004990230000000000000000"],"f":[4,"0008000000000168e999999000ac9e888888000e00d000000000c104000000000"],"g":[8,"00000242000000002cfefc2047000b81008b02d000e00000e00e000d20001d01e0005c545b85c9000dddddddc8100000000000000000000000000"],"h":[8,"0000000000000dddddddddd0004446c54444000000c200000000000e000000000000c8222220000003cfffff00000000000000000000000000000"],"i":[3,"0000000000000c50ddddddd00031044444440000000000000000"],"j":[3,"000000000001ec50dddddddde931044444444200000000000000"],"k":[7,"0000000000000dddddddddd000444445d54400000003de6000000003e43da1000000e4001ad00000030000070000000000000000"],"l":[3,"0000000000000dddddddddd00044444444440000000000000000"],"m":[12,"0000000000000000ddddddd0000005b54444000000d100000000000e100000000000bc777770000002ebaaaa000000a400000000000e000000000000d6100000000005efffff00000000122220000000000000000"],"n":[8,"0000000000000000ddddddd0000004c64444000000c200000000000e000000000000c8222220000003cfffff00000000000000000000000000000"],"o":[8,"00000242000000001cfefc1000000a91019a000000e10001e000000d10001d0000009a213b900000019fff9100000000020000000000000000000"],"p":[8,"0000000000000000dddddddddd0006c546c7444000c10002c000000e00000e000000b91019b0000002cfefc200000000242000000000000000000"],"q":[8,"00000242000000002cfefc2000000b81018b000000e00000e000000d20001d0000005c645c7444000dddddddddd00000000000000000000000000"],"r":[5,"0000000000000000ddddddd0000003d64444000000c400000000000f1000000000002000000000"],"s":[6,"00004200230000008de303c000000d17a00e000000e01e20e000000d309caa00000041007810000000000000000"],"t":[5,"000900000000007bfccccb3000055e55558d000000d00000e00000050000050000000000000000"],"u":[8,"0000000000000000ffffec3000000333338c000000000000e000000000002d00000033335c5000000eeeeeee00000000000000000000000000000"],"v":[7,"000c7100000000006cfa5000000000027ce800000000003af000000028dd82000000cfa400000000061000000000000000000000"],"w":[10,"000b7300000000007beea5100000000037cf0000000049dc8000000aeb7200000000dd84000000000038cea500000000005cf00000037bfc84000000ea620000000000000000000"],"x":[7,"0005000006000000e9101bd0000001ad6e8000000000bf9000000002cb4da1000000e70019e00000030000040000000000000000"],"y":[7,"000c61000000c0006ce930001e0000039ec66d700000003bfb50000027dd82000000cfa400000000061000000000000000000000"],"z":[6,"0004000017000000d0004df000000d009d4d000000d3da10d000000fe5000d00000082000080000000000000000"],"0":[7,"000355420000006eedcdfc30003e4000017d0006a0000000e1004d2000004e00008fca9ade500000257875100000000000000000"],"1":[7,"0000000000000009200000000007b00000000003fa99999990002888888888000000000000000000000000000000000000000000"],"2":[7,"01000000160000d300002df0004c00002d7f000690003e51f0003e438e401f00007eea2001f00000000000060000000000000000"],"3":[7,"03000000350001e2001001e0005b004a000e10069006b000e1003e33cb205d00008fe65ede500000000035200000000000000000"],"4":[7,"0000019c0000000004d9e000000008d32e0000003d8002e000004fa8889f880003888889e880000000002d000000000000000000"],"5":[7,"00000000120003acde5002d0004d53a5000e1004c00a5000e1004c008a004d00039001ddce500000000155200000000000000000"],"6":[7,"0000344200000019eefeeb20000ba359007c0003c00b2000e1005900b5002e00058004e99e700000000377300000000000000000"],"7":[7,"25000000000004c000000010004c0000029e0004c0004bfa30004c16cd71000004eeb50000000028300000000000000000000000"],"8":[7,"000000142000008ed53ede70003d34ed402e00069008b000d1004c12dd401e0000aff64ead800000210027400000000000000000"],"9":[7,"002430000000008edeb00081003d100a600c200590006701e0003d100a31b900008eacdcfa100000268752000000000000000000"],".":[3,"0000000000000000000007f20000000000370000000000000000"],",":[3,"0000000002550000000008fc4000000000320000000000000000"],":":[4,"0000000000000001c60006c100000a50004a10000000000000000000000000000"],";":[4,"0000000000230001c60006ee60000a50004500000000000000000000000000000"],"!":[5,"000000000000000000000010004eedccb47f200265433213700000000000000000000000000000"],"?":[7,"00000000000001d000000000004b0001735b1005a002d825b1002e66d6000000004bb50000000000000000000000000000000000"],"'":[4,"000000000000046530000000007db900000000000000000000000000000000000"],"\"":[7,"000000000000046530000000007db900000000012000000000007ffb000000000120000000000000000000000000000000000000"],"(":[5,"000011100000016befffec8200eb63101259e91200000000017200000000000000000000000000"],")":[5,"000000000000082000000016d29ed97678beb3001489aa96200000000000000000000000000000"],"[":[5,"0000000000000999999999999187777777777d210000000000a200000000000000000000000000"],"]":[5,"000000000003110000000000b2dcccccccccce2333333333333000000000000000000000000000"],"/":[6,"0000000000141000000037bfc100037bed951006aed962000000a62000000000000000000000000000000000000"],"-":[4,"0000024000000000006a000000000006a00000000000580000000000000000000"],"+":[7,"000004100000000000a400000000000a4000000002ddeeda000000011a511000000000a400000000000520000000000000000000"],"&":[10,"0000001420000005503eef500009cdbc506c0000e10ad101f0000e22dab02d00007fe50aa7a0000021000bf30000000007ed9000000000b41c00000000000020000000000000000"],"*":[8,"000000000000000b601000000000876d1000000689eb40000000689eb4000000000876d100000000b601000000000000000000000000000000000"],"=":[7,"00005023000000000e069000000000e069000000000e069000000000e069000000000e0690000000007034000000000000000000"],"%":[11,"000331000000000cbbd200000003a006700500001d77c42ab0000027747d5000000003c81000000019c38ba400001d607934d000011007701d100000001bee700000000000000000000000000000"],"#":[8,"00001016000000000d02b140000002e8bfca00003dce65b000000000d02c580000036ecee8500003b8d22b000000000d016000000000100000000"],"@":[12,"00000232000000007dcbdd400000a910004d30005a0389715a000b36d769b0d000d0d1000c0d000d0d001680d000c1ceffd42b0007811001c230000b92016b00000007ced91000000000000000000000000000000"],"_":[5,"00000000000c100000000000c100000000000c100000000000c100000000000c10000000000050"],"~":[7,"000003300000000000d200000000000e000000000000b50000000000069000000000006800000000000610000000000000000000"],"<":[7,"000002200000000000bb000000000049c3000000000c259000000005900d20000000c20078000000260001700000000000000000"],">":[7,"0024000050000001d1006900000006800c200000000c14a00000000068b40000000000cc00000000000430000000000000000000"]};
var ffChatFonts = [
	{ glyphs: ffFontGlyphs(ffChatFont), rows: 13, up: 9, line: 13, space: 2, weight: 1 },
	{ glyphs: ffFontGlyphs(ffChatFontMiddle), rows: 13, up: 9, line: 16, space: 2, weight: 1 },
	{ glyphs: ffFontGlyphs(ffChatFontBig), rows: 17, up: 12, line: 17, space: 3, weight: 0.54 }
];
var ffChatImgs = {};
[
	["minus", "iVBORw0KGgoAAAANSUhEUgAAAA4AAAAOCAMAAAAolt3jAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAB4UExURVxYViYiIB0aGH5XGKJ7PKqDRKeAQXtWEhwYFp53OMegYdKsas6naMafYNqzdNewcdavcMqkYxoWFcOcXKZ/QFU1AU0wAUMrATwjAS0cASYYAZpzNLmSU76XWLaPULOMTb+YWa6HSK+ISZZvMJ94OXJMCiwoJhYSEdIOaIMAAAAJbm9QRQAAAAAAAAAAAKGKctUAAACQSURBVBhXPcvRDoIwDIXhouuYGw7aOhVXQRTx/d/QDBL+uy8nB6A67FUA1dHgmjWmrsCdfNhqzujA2Rjb0MUYI6EDxjaGEAoDMjBSIyKeiMgy8IVSSul6u/diCsOG/kGZgQ2Va9uFRlZ6Lyqiz6cWWvGiOoyDjuuqL9VhmnB8fxhcbdDk2cw556+DhX97vPwB3s0M0iGaUFQAAAAASUVORK5CYII="],
	["bubble", "iVBORw0KGgoAAAANSUhEUgAAAAsAAAALCAMAAACecocUAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAPUExURQAAAdng3sTQzZ/ZzgAAAIXb17AAAAAFdFJOU/////8A+7YOUwAAAAlub1BFAAAAAAAAAAAAoYpy1QAAADhJREFUGFdFzDEOADEIA8E9s/9/cwTkFBdm5AKUjSLfJMjPhOs8NwtIlgVSG+xXMGNbqT1T09dDDzNqAP7Svpx8AAAAAElFTkSuQmCC"],
	["left0", "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAkUExURerCguvDguO7fNuzc9OrbMujZMObXbyUVqyERqN8PZlyNQAAABhMfhoAAAAMdFJOU///////////////ABLfzs4AAAAJbm9QRQAAAAAAAAAAAKGKctUAAABTSURBVChTbctZCoAwEATRdjKrff/7SlDCRH2fBQUcG0A2h0CEjQjG6GEMqFIXqsKMttBshsYM7vSF7ohgLIxAZl8yZ8jbE6pYtxmqZmj+wvnyCRd2yQfLEcMOJwAAAABJRU5ErkJggg=="],
	["left1", "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAwUExURaHt/aLu/pfd/I3T9InL6oTD4Hy72Hezz3KrxWuju3OluWabsmGTqVuKn1uKngAAACSgYm4AAAAQdFJOU////////////////////wDgI10ZAAAACW5vUEUAAAAAAAAAAAChinLVAAAAaElEQVQoU2XL0Q4DIQhE0SmIwIrL///txro1mp4ncsMAnwNARLwQEZhzw/wfSsnx+cVZCkRSlhQZYSOCWrMuWStUUyczS1WY7RMzuOflbpf7CO4jtOkN8/hpDXGGQO8R76ZF9I67H+4HQ4QJrcCCrQoAAAAASUVORK5CYII="],
	["left2", "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAAW5vUEUAYtdMlAAAAARub1BFAAAAAEEgjiIAAAAMUExURWJiYltbW1RUVAAAAOtQCNwAAAAEdFJOU////wBAKqn0AAAACW5vUEUAAAAAAAAAAAChinLVAAAAOklEQVQoU43LUQoAIAhEQXe9/53DDNkowYf4MajZIJcakOPayHHAAH1JQNVB93KAdHAXQAZIf7h7YAG1CwGoA8gt1wAAAABJRU5ErkJggg=="]
].forEach(function (i) { A1lib.imageDataFromUrl("data:image/png;base64," + i[1]).then(function (img) { ffChatImgs[i[0]] = img; }); });

/**
 * finds the borders of the chat window that has its input line at this bubble, or null if the bubble is part of a message.
 * There is a gold line of 2 pixels with a darker one on both sides above the input line, and another one above the messages
 */
function ffChatWindowAt(img, bubble) {
	var light = function (buf, x, y) { var i = (x + y * buf.width) * 4; return Math.max(buf.data[i], buf.data[i + 1], buf.data[i + 2]); };
	var isline = function (buf, x, y) {
		return Math.min(light(buf, x, y), light(buf, x, y + 1)) - Math.max(light(buf, x, y - 1), light(buf, x, y + 2)) >= 12;
	};
	if (bubble.y < 60) { return null; }
	var x0 = Math.max(0, bubble.x - 1500), w = Math.min(img.width, bubble.x + 1500) - x0;
	var strip = img.toData(x0, bubble.y - 9, w, 4);
	//follow the line to both sides, a few pixels can be different
	var follow = function (step) {
		var end = -1;
		for (var x = bubble.x - x0, miss = 0; x >= 0 && x < w && miss < 4; x += step) {
			if (isline(strip, x, 1)) { end = x; miss = 0; }
			else { miss++; }
		}
		return end;
	};
	var left = follow(-1), right = follow(1);
	if (left == -1 || right == -1 || right - left < 150) { return null; }
	left += x0;
	right += x0;
	//the line above the messages, next to the scrollbar where there is not much text
	var top = Math.max(0, bubble.y - 1200), cols = 40;
	var side = img.toData(right - 20 - cols, top, cols, bubble.y - 40 - top);
	for (var y = side.height - 3; y > 0; y--) {
		var n = 0;
		for (var x = 0; x < cols; x++) { if (isline(side, x, y)) { n++; } }
		if (n >= cols * 0.85) { return { left: left, right: right, top: top + y }; }
	}
	return null;
}

/** finds the open chat windows, returns the text area of each */
function ffFindChatAreas(img) {
	if (!ffChatImgs.minus || !ffChatImgs.bubble) { return []; }
	var minus = A1lib.findSubimage(img, ffChatImgs.minus);
	var bubbles = A1lib.findSubimage(img, ffChatImgs.bubble);
	var areas = [];
	//the bar with the minus button can be hidden, then only the borders of the window show where it is
	bubbles = bubbles.filter(function (b) {
		var win = ffChatWindowAt(img, b);
		if (!win || minus.some(function (m) { return Math.abs(m.x - win.right) < 50 && m.y < win.top + 5 && m.y > win.top - 40; })) { return true; }
		//the same area as with the button
		areas.push({ x: win.left, y: win.top + 3, w: win.right - 14 - win.left, h: b.y - 10 - (win.top + 3) });
		return false;
	});
	minus.forEach(function (m) {
		//the lowest bubble is the one at the input line, the others are quickchat messages
		var limit = minus.reduce(function (y, o) {
			//a wider window below this one has no bubble of its own to the right of this button, a window to the right has
			var below = Math.abs(o.x - m.x) < 200 || (o.x > m.x && !bubbles.some(function (b) { return b.x > m.x && b.x < o.x && b.y > o.y + 40; }));
			return o.y > m.y + 30 && below ? Math.min(y, o.y) : y;
		}, Infinity);
		var possible = bubbles.filter(function (b) { return b.x < m.x && b.x > m.x - 1500 && b.y > m.y + 40 && b.y < limit; });
		if (!possible.length) { return; }
		//with another chat window to the left, its bubble can be at the same height. A window that ends above this one is not in between
		var between = minus.filter(function (o) {
			return o.x < m.x && !bubbles.some(function (b) { return b.x < o.x && b.y > o.y + 40 && b.y < m.y; });
		});
		var own = possible.filter(function (b) { return !between.some(function (o) { return o.x > b.x && o.y + 40 < b.y; }); });
		var bubble = (own.length ? own : possible).reduce(function (low, b) { return b.y > low.y ? b : low; });
		var sx = Math.max(0, bubble.x - 300);
		var left = null;
		for (var a = 0; a < 3 && !left; a++) {
			var needle = ffChatImgs["left" + a];
			//the nearest one, a small chat window to the left can be within the searched area
			left = needle && A1lib.findSubimage(img, needle, sx, Math.max(0, m.y - 3), Math.min(330, img.width - sx), 22)
				.reduce(function (near, p) { return !near || p.x > near.x ? p : near; }, null);
		}
		var x = left ? Math.max(0, left.x - 2) : sx;
		areas.push({ x: x, y: m.y + 21, w: m.x + 2 - x, h: bubble.y - 10 - (m.y + 21) });
	});
	return areas;
}

/**
 * reads one line of text, base is the y of the lowest pixel row of a normal letter
 * font is one of ffChatFonts or ffDialogFontInfo, dark means dark text on a light background
 * game reads only the orange text of game messages, which is too dark to be read as normal text
 */
function ffReadChatLine(buf, base, font, dark, game) {
	var glyphs = font.glyphs, weight = font.weight, space = font.space;
	var full = game ? 150 : 238;//brightness of a solid pixel
	var w = buf.width, d = buf.data, rows = font.rows, top = base - font.up;
	var x, y, i, a;
	var ink = new Float32Array(w * rows);
	//text stands out from the background, compare each part of the line with the background around it
	for (var x0 = 0; x0 < w; x0 += 40) {
		var x1 = Math.min(w, x0 + 40), vals = [];
		for (x = x0; x < x1; x++) {
			for (y = 0; y < rows; y++) {
				i = (x + (top + y) * w) * 4;
				var light = game ? Math.max(0, d[i] - d[i + 2]) : Math.max(d[i], d[i + 1], d[i + 2]);
				vals.push(ink[x * rows + y] = dark ? 255 - light : light);
			}
		}
		vals.sort(function (p, q) { return p - q; });
		var bg = vals[vals.length >> 1];
		for (i = x0 * rows; i < x1 * rows; i++) { ink[i] = Math.max(0, Math.min(1, (ink[i] - bg) / Math.max(60, full - bg))); }
	}
	//ink left over when a column is not explained by any letter
	var empty = new Float32Array(w);
	var first = -1, last = -1;
	for (x = 0; x < w; x++) {
		var peak = 0;
		for (y = 0; y < rows; y++) { a = ink[x * rows + y]; empty[x] += a * a * weight; if (a > peak) { peak = a; } }
		if (peak > 0.5) { if (first == -1) { first = x; } last = x; }
	}
	if (first == -1) { return { text: "", chars: 0, cost: 0 }; }
	//best way to split the line in letters, spaces and unknown columns (icons)
	var end = last + 1;
	var cost = new Float32Array(end + 20).fill(Infinity);
	var from = new Int32Array(end + 20);
	var chr = new Array(end + 20);
	var step = function (x, to, c, ch) { if (c < cost[to]) { cost[to] = c; from[to] = x; chr[to] = ch; } };
	//the first letter can have some empty columns on its left, like the 1
	var start = Math.max(0, first - 3);
	for (x = start; x <= Math.max(0, first - 1); x++) { cost[x] = 0; from[x] = -1; }
	for (x = start; x < end; x++) {
		var c0 = cost[x];
		if (c0 == Infinity) { continue; }
		//not worth looking at when there is a much better way to get past this point
		var worse = false;
		for (i = 1; i < 8 && !worse; i++) { worse = cost[x + i] + 5 < c0; }
		if (worse) { continue; }
		step(x, x + 1, c0 + 0.6 + empty[x], "");
		if (x + space + 1 < w) {
			var blank = c0 + 0.05;
			for (i = 0; i < space; i++) { blank += empty[x + i]; }
			step(x, x + space, blank, " ");
			step(x, x + space + 1, blank + empty[x + space], " ");
		}
		for (var g = 0; g < glyphs.length; g++) {
			var glyph = glyphs[g], sum = 0;
			for (var col = 0; col <= glyph.w && x + col < w; col++) {
				i = (x + col) * rows; a = col * rows;
				for (y = 0; y < rows; y++) { var diff = ink[i + y] - glyph.px[a + y]; sum += diff * diff * weight; }
				if (sum > 6) { break; }
				if (col + 1 >= glyph.w - 2 && col > 0) { step(x, x + col + 1, c0 + sum + (col + 1 < glyph.w - 1 || col + 1 > glyph.w ? 0.3 : 0), glyph.chr); }
			}
		}
	}
	//the last letter can stick out a bit past the last bright column
	var best = end;
	for (x = end; x < end + 4; x++) { if (cost[x] < cost[best]) { best = x; } }
	var text = "", chars = 0;
	for (x = best; from[x] != -1; x = from[x]) {
		text = chr[x] + text;
		if (chr[x] && chr[x] != " ") { chars++; }
	}
	return { text: text.replace(/ +/g, " ").trim(), chars: chars, cost: cost[best] };
}

/** quick check for the orange text of game messages, some player titles have the same colour. minwidth is the least distance between the first and last letter */
function ffHasGameText(buf, base, font, minwidth) {
	var d = buf.data, n = 0, first = buf.width, last = 0;
	for (var y = base - font.up; y <= base; y++) {
		for (var x = 0, i = y * buf.width * 4; x < buf.width; x++, i += 4) {
			if (d[i] > 110 && d[i] - d[i + 2] > 90) {
				n++;
				if (x < first) { first = x; }
				if (x > last) { last = x; }
			}
		}
	}
	return n >= 40 && last - first >= (minwidth || 0);
}

/** true if both are the same chat line, a bright or moving background can change a letter now and then */
function ffChatSameLine(a, b) {
	if (a == b) { return true; }
	var time = Chatbox.default.getMessageTime;
	if (time(a) != -1 && time(b) != -1 && time(a) != time(b)) { return false; }
	a = ffChatNormalize(a).replace(/[^a-z0-9]/g, "");
	b = ffChatNormalize(b).replace(/[^a-z0-9]/g, "");
	var max = Math.floor(Math.max(a.length, b.length) * 0.15);
	if (Math.abs(a.length - b.length) > max) { return false; }
	//edit distance
	var row = [];
	for (var i = 0; i <= b.length; i++) { row[i] = i; }
	for (var j = 1; j <= a.length; j++) {
		var diag = row[0];
		row[0] = j;
		for (i = 1; i <= b.length; i++) {
			var next = Math.min(row[i] + 1, row[i - 1] + 1, diag + (a[j - 1] == b[i - 1] ? 0 : 1));
			diag = row[i];
			row[i] = next;
		}
	}
	return row[b.length] <= max;
}

/**
 * how much two lines that are not the same count as a difference. The same text with another time counts less: the time was
 * misread or the message was sent again. Otherwise one misread time makes a chat with only a few lines look like another one
 */
function ffChatDifference(a, b) {
	var time = /^\[\d\d:\d\d:\d\d\]/;
	return time.test(a) && time.test(b) && ffChatSameLine(a.replace(time, ""), b.replace(time, "")) ? 0.25 : 1;
}

/** the time of a chat message in seconds, or -1 if there is none or it was misread */
function ffChatTime(text) {
	return /^\[([01]\d|2[0-3]):[0-5]\d:[0-5]\d\]/.test(text) ? Chatbox.default.getMessageTime(text) : -1;
}

/** the first bracket of the time, and a part of the first digit, is cut off when the chat is partly outside the game window */
function ffRepairTime(text) {
	var m = text.match(/^[^\[\]]{0,2}?(([01]\d|2[0-3])(:[0-5]\d:[0-5]\d\].*))$/);
	if (m) { return "[" + m[1]; }
	m = text.match(/^[^\[\]]{0,3}?(\d)(:[0-5]\d:[0-5]\d\].*)$/);
	if (!m) { return text; }
	//use the hour that is closest to the game time (UTC)
	var now = new Date(Date.now()).getUTCHours();
	var hour = [+m[1], 10 + +m[1], 20 + +m[1]].filter(function (h) { return h < 24; }).sort(function (a, b) {
		return Math.abs(ffTimeDiff(a * 3600, now * 3600)) - Math.abs(ffTimeDiff(b * 3600, now * 3600));
	})[0];
	return "[" + (hour < 10 ? "0" : "") + hour + m[2];
}

/** every font size and distance from the bottom that the lines can have */
var ffChatPositions = [];
ffChatFonts.forEach(function (font) { for (var a = 0; a < font.line; a++) { ffChatPositions.push({ font: font, offset: a }); } });
var ffChatSearchTime = 40;//longest time in ms to look for the lines during one read, everything else waits for it

/** reads a chat window, remembers the previous read to find out which messages are new */
function FFChatReader(area) {
	this.area = area;
	this.font = null;
	this.offset = -1;//how far the lines are scrolled away from the bottom, in pixels
	this.lost = false;//the lines were not readable at that offset the last time
	this.searched = 0;//how many of the positions were tried, and the ones that are readable
	this.possible = [];
	this.lostat = 0;//since when nothing is readable
	this.nextarea = null;
	this.prev = null;
	this.known = null;//the last lines before the chat suddenly looked different
	this.knownreads = 0;
	this.lasttime = -1;//the last time that is confirmed by another message with that time or later, one misread time makes no difference
	this.unsure = [];//messages with a later time
	this.freshunsure = [];
	this.fresh = 0;//number of new lines at the bottom that are read a few times, in case a letter was misread
	this.repeat = 0;
	this.lastlines = [];//the messages with that time
	this.freshtime = -1;//time of the last message before the new lines
	this.freshlines = [];
	this.hastext = false;
}
/** 0 if most lines are not readable, otherwise higher is better */
FFChatReader.good = function (lines) {
	var score = 0, bad = 0, good = 0;
	lines.forEach(function (l) {
		if (l.chars < 5) { return; }
		if (l.cost / l.chars < 1.3) { good++; score += l.chars - l.cost / 2; }
		else { bad++; }
	});
	return good > bad ? score : 0;
};
/**
 * the visible lines from top to bottom (only the lowest ones if max is given), or null if the text is not readable
 * text is without the text of game messages, key does have it and big is set for the big fish message
 * If the text is not readable, the other positions are tried for at most maxtime. The next call continues with the search
 */
FFChatReader.prototype.readLines = function (buf, max, maxtime) {
	var area = this.area;
	var read = function (font, offset, max) {
		var lines = [];
		for (var base = area.h - 5 - offset; base >= font.up && lines.length < max; base -= font.line) {
			var line = ffReadChatLine(buf, base, font);
			line.text = ffRepairTime(line.text);
			line.key = line.text;
			line.big = ffIsBigFishText(line.text);
			if (ffHasGameText(buf, base, font)) {
				var game = ffReadChatLine(buf, base, font, false, true);
				line.big = line.big || ffIsBigFishText(game.text);
				//otherwise it is a player with an orange title
				if (game.chars && game.cost / game.chars < line.cost / line.chars) {
					line.key = (line.text.match(/^\[\d\d:\d\d:\d\d\]/) || [""])[0] + game.text;
					line.chars = game.chars;
					line.cost = game.cost;
				}
			}
			lines.unshift(line);
		}
		return lines;
	};
	var self = this;
	var tryread = function () {
		//a few lines are enough to see if the text is back
		if (self.offset == -1 || (self.lost && !FFChatReader.good(read(self.font, self.offset, 3)))) { return null; }
		var lines = read(self.font, self.offset, max || Infinity);
		self.lost = !FFChatReader.good(lines);
		return self.lost ? null : lines;
	};
	var lines = tryread();
	if (!lines && this.search(function (p) { return FFChatReader.good(read(p.font, p.offset, 3)); }, maxtime || ffChatSearchTime)) { lines = tryread(); }
	if (lines) { this.searched = 0; this.possible = []; }
	return lines;
};
/** looks for the position of the lines, true if it was found. rate gives the score of a position */
FFChatReader.prototype.search = function (rate, maxtime) {
	var end = Date.now() + maxtime;
	//the font size rarely changes, so the other sizes are only tried if the text is not found in the last known one
	var font = this.font;
	var known = ffChatPositions.filter(function (p) { return p.font == font; });
	var order = known.concat(ffChatPositions.filter(function (p) { return p.font != font; }));
	while (this.searched < order.length && (this.searched != known.length || !this.possible.length)) {
		var p = order[this.searched++];
		if (rate(p)) { this.possible.push(p); }
		if (Date.now() >= end) { return false; }
	}
	//the chat can be different by now, so compare the scores on the same image
	var best = null, bestscore = 0;
	this.possible.forEach(function (p) {
		var score = rate(p);
		if (score > bestscore) { best = p; bestscore = score; }
	});
	this.searched = 0;
	this.possible = [];
	if (!best) { return false; }
	this.font = best.font;
	this.offset = best.offset;
	this.lost = false;
	return true;
};
/** only the text of the visible lines */
FFChatReader.prototype.readAll = function (img, max, maxtime) {
	var lines = this.readLines(img.toData(this.area.x, this.area.y, this.area.w, this.area.h), max, maxtime);
	return lines && lines.map(function (l) { return l.text; });
};
/**
 * how many lines came in at the bottom, or null if the lines have nothing in common. It is negative if the newest lines are
 * missing, because the chat was scrolled or the window was moved a bit
 */
FFChatReader.newLines = function (prev, lines) {
	var added = null, best = -1;
	var compare = function (n) {
		var last = Math.min(lines.length, lines.length - n), prevlast = Math.min(prev.length, prev.length + n);
		var same = 0, other = 0;
		//from the bottom up, there can be more or less lines than before if the window was resized
		for (var a = 1; a <= last && a <= prevlast; a++) {
			var line = lines[last - a], old = prev[prevlast - a];
			if (!line && !old) { continue; }
			if (ffChatSameLine(line, old)) { same++; }
			else { other += ffChatDifference(line, old); }
		}
		//one line that was sent before is not enough to know that the newest lines are missing
		if (same > (n < 0 ? 1 : 0) && same - other * 4 > best) { added = n; best = same - other * 4; }
	};
	//compare all of them, a new line below the same message a few times looks like a misread line without new ones
	for (var n = 0; n < lines.length; n++) { compare(n); }
	for (n = -1; n > -prev.length; n--) { compare(n); }
	return added;
};
/** remembers the lines for the next read and returns how many are new */
FFChatReader.prototype.updatePrev = function (lines) {
	var prev = this.prev;
	if (!prev) { this.prev = lines; return null; }
	var added = FFChatReader.newLines(prev, lines);
	//while a window is resized or moved there can be older lines at its old place. Those are not new, and neither are the
	//lines after it that were read before
	if (this.known) {
		var n = FFChatReader.newLines(this.known, lines);
		if (n != null && (added == null || n < added)) { added = n; }
		if ((n != null && n >= 0) || --this.knownreads <= 0) { this.known = null; }
	}
	else if (added == null) { this.known = prev; this.knownreads = 25; }
	//keep the newest lines if they are not visible now, they would seem to be new afterwards
	if (added == null || added >= 0 || this.known) { this.prev = lines; }
	return added;
};
/** the messages that are new since the previous read, nothing on the first read or when the chat was scrolled */
FFChatReader.prototype.readNew = function (img) {
	this.lines = this.readLines(img.toData(this.area.x, this.area.y, this.area.w, this.area.h), 10);
	this.hastext = !!this.lines;
	if (!this.lines) { return []; }
	var lines = this.lines.map(function (l) { return l.text; });
	var added = this.updatePrev(lines);
	if (--this.repeat <= 0 || added == null || added < 0) { this.fresh = 0; }
	if (added > 0) {
		if (!this.fresh) { this.freshtime = this.lasttime; this.freshlines = this.lastlines; this.freshunsure = this.unsure; }
		this.fresh += added;
		this.repeat = 3;
	}
	var self = this;
	var isolder = function (t, last) { return last != -1 && t < last && last - t < 12 * 3600; };
	var times = lines.map(ffChatTime);
	lines.forEach(function (l, i) {
		var t = times[i];
		if (t == -1 || isolder(t, self.lasttime)) { return; }
		if (!times.some(function (o, j) { return j != i && o != -1 && ffTimeDiff(o, t) >= 0; })) {
			if (t != self.lasttime && self.unsure.indexOf(l) == -1) { self.unsure = self.unsure.concat([l]).slice(-5); }
			return;
		}
		if (t != self.lasttime) { self.lastlines = []; }
		self.lasttime = t;
		if (self.lastlines.indexOf(l) == -1) { self.lastlines = self.lastlines.concat([l]); }
	});
	//lines that come into view by scrolling down are older than the last message
	var old = false;
	return (this.fresh ? lines.slice(-this.fresh) : []).filter(function (l) {
		var t = ffChatTime(l);
		if (t != -1) {
			old = isolder(t, self.freshtime) || self.freshlines.some(function (o) { return t == self.freshtime && ffChatSameLine(o, l); }) ||
				self.freshunsure.some(function (o) { return ffChatTime(o) == t && ffChatSameLine(o, l); });
		}
		return !old;
	});
};

var ffSameArea = function (a, b) { return a.x == b.x && a.y == b.y && a.w == b.w && a.h == b.h; };

/** returns a reader for every chat window, or null if none are readable */
function ffFindChat(img) {
	var readers = ffFindChatAreas(img).map(function (area) {
		//looking for the lines is slow, so do that only once for a window that is not readable
		return ffChat.unreadable.filter(function (r) { return ffSameArea(r.area, area); })[0] || new FFChatReader(area);
	});
	var readable = readers.filter(function (r) { return r.readAll(img, 0, ffChat.unreadable.indexOf(r) == -1 ? Infinity : 0); });
	if (readable.length) { ffChat.unreadable = []; return readers; }
	ffChat.unreadable = readers;
	//other font sizes and the older font
	var pos = new Chatbox.default().find(img);
	readers = (pos ? pos.boxes : []).map(function (box) {
		var probe = new Chatbox.default(), r = new Chatbox.default();
		probe.pos = r.pos = { mainbox: box, boxes: [box] };
		probe.read(img);
		r.font = probe.font;
		return r;
	}).filter(function (r) { return r.font; });
	return readers.length ? readers : null;
}

/** follows chat windows that were moved or resized and adds the ones that were opened, while other windows are still readable */
function ffUpdateChatAreas(img, now) {
	var areas = ffFindChatAreas(img), readers = ffChat.readers;
	//readers without a window at the same place
	var free = readers.filter(function (r) {
		var found = areas.some(function (a) { return ffSameArea(a, r.area); });
		if (found) { r.nextarea = null; }
		return !found;
	});
	areas.filter(function (a) { return !readers.some(function (r) { return ffSameArea(a, r.area); }); }).forEach(function (a) {
		var near = free.filter(function (r) {
			var x = r.area.x + r.area.w / 2, y = r.area.y + r.area.h / 2;
			return x >= a.x && x < a.x + a.w && y >= a.y && y < a.y + a.h;
		})[0];
		var moved = near || free.filter(function (r) { return !r.hastext && r.area.w == a.w && r.area.h == a.h; })[0];
		if (!moved) { readers.push(new FFChatReader(a)); return; }
		free.splice(free.indexOf(moved), 1);
		//as long as the text is readable the new place has to be found twice, something can cover a part of the window
		if (moved.hastext && !(moved.nextarea && ffSameArea(moved.nextarea, a))) { moved.nextarea = a; return; }
		moved.area = a;
		moved.nextarea = null;
	});
	readers = readers.filter(function (r) {
		if (r.hastext || free.indexOf(r) == -1) { r.lostat = 0; return true; }
		r.lostat = r.lostat || now;
		return now - r.lostat < ffTrackGap;
	});
	if (readers.length) { ffChat.readers = readers; }
}

/** reads every message in a pasted screenshot */
function ffReadChatOnce(img) {
	if (!ffChat.on || !window.Chatbox) { return []; }
	return (ffFindChat(img) || []).reduce(function (all, r) {
		var lines = r.readAll ? (r.readAll(img, 0, Infinity) || []).map(function (l) { return { text: l }; }) : r.read(img);
		return all.concat(ffChatReports(lines || []));
	}, []);
}

/** reads only the messages that are new since the previous call */
function ffPollChat() {
	if ((!ffChat.on && !ffBigFish.mode && !ffIdle.mode) || !window.Chatbox) { return []; }
	var img = A1lib.captureHoldFullRs();
	if (!ffChat.readers) {
		if (ffChat.lastfind + 5000 > Date.now()) { return []; }
		ffChat.lastfind = Date.now();
		ffChat.readers = ffFindChat(img);
		ffChat.empty = 0;
		if (!ffChat.readers) { return []; }
	}
	var reports = [];
	var hastext = false;
	try {
		ffChat.readers.forEach(function (r) {
			if (r.readNew) {
				var added = r.readNew(img);
				if (r.hastext) { hastext = true; }
				if ((ffBigFish.mode || ffIdle.mode) && r.lines) { ffCheckBigFish(r, r.lines); }
				reports = reports.concat(ffChatReports(added.map(function (l) { return { text: l }; })));
				return;
			}
			var lines = r.read(img);
			if (!lines) { return; }
			if (r.overlaplines.some(function (l) { return l.text; })) { hastext = true; }
			//if every visible line is new then this is the first read or the chat was scrolled,
			//and the messages can be from a previous game
			var visible = 0;
			while (r.pos.mainbox.line0y - (visible + 1) * r.font.lineheight + r.font.dy >= 0) { visible++; }
			if (lines.length < visible) {
				ffBigFishEvents(lines.map(function (l) { return ffBigFishEvent(l.text); }).filter(function (event, a) {
					return event && !(event == "hooked" && ffBigFishSeen(Chatbox.default.getMessageTime(lines[a].text), Date.now()));
				}));
			}
			if (lines.length < visible) { reports = reports.concat(ffChatReports(lines)); }
		});
	} catch (e) { qw("failed to read chat: " + e); hastext = false; }
	//after reading, so it is known which windows are not readable anymore
	if (ffChat.readers[0].readNew && ffChat.lastfind + 10000 < Date.now()) {
		ffChat.lastfind = Date.now();
		ffUpdateChatAreas(img, Date.now());
	}
	//nothing readable for a while: the chat window was moved, resized or closed
	ffChat.empty = hastext ? 0 : ffChat.empty + 1;
	if (ffChat.empty >= 10) {
		//keep where the lines are, but not what was read
		var unreadable = ffChat.readers.filter(function (r) { return r.readNew; }).map(function (r) {
			var fresh = new FFChatReader(r.area);
			fresh.font = r.font;
			fresh.offset = r.offset;
			fresh.lost = true;
			return fresh;
		});
		ffDropChatReaders();
		ffChat.unreadable = unreadable;
	}
	return ffChat.on ? reports : [];
}

/* ---------- big fish alert ----------
 * Casting again throws away a big fish that is on the hook. When the game says "You have hooked a big fish!" the Cast button
 * is covered by a blinking red box, with a text at the cursor and a beep. It is only a drawing, clicks still go through it. */
var ffBigFish = {
	mode: 2,//0 = off, 1 = without sound, 2 = with sound
	active: false, test: false, started: 0, until: 0, timer: 0, ticks: 0, misses: 0,
	times: [], oldtracks: [],//handled messages and chat windows that disappeared
	count: null, nextcount: null, catches: null, lastrows: null,//to find out when it is over
	cast: null,//position of the Cast button relative to the bait buttons, once it has been seen
	el: null, audio: null
};
var ffBigFishTime = 60000;//in case the end is not noticed
try { ffBigFish.mode = { "0": 0, "1": 1 }[window.localStorage.getItem("ff_bigfish")]; } catch (e) { }
if (ffBigFish.mode == null) { ffBigFish.mode = 2; }

/** true for the game message, not for a player who types the same text */
function ffIsBigFishText(text) {
	var msg = text.replace(/^.{0,3}(?=\[\d\d:\d\d:\d\d)/, "").replace(/^\s*(\[[^\]]*\]\s*)+/, "");
	msg = ffChatNormalize(msg).replace(/[^a-z]/g, "");
	//a letter can be misread now and then, but "a bi" has to be right: there could be other fish on the hook
	var start = ffChatNormalize("youhavehooked"), wrong = 0;
	for (var a = 0; a < start.length; a++) { if (msg[a] != start[a]) { wrong++; } }
	return wrong <= 2 && msg.substr(start.length, 3) == ffChatNormalize("abi");
}

/**
 * what a game message says about a big fish: "hooked" (yours), "own" (yours is caught), "assisting" (you started to help
 * someone), "assist" (the one you helped with is caught) or "". A long name can move the end of the message to the next line
 */
function ffBigFishEvent(text) {
	if (ffIsBigFishText(text)) { return "hooked"; }
	var msg = text.replace(/^.{0,3}(?=\[\d\d:\d\d:\d\d)/, "").replace(/^\s*(\[[^\]]*\]\s*)+/, "");
	if (msg.indexOf(":") != -1) { return ""; }//typed by a player
	msg = ffChatNormalize(msg).replace(/[^a-z]/g, "");
	if (msg.indexOf(ffChatNormalize("youarenowassisting")) == 0) { return "assisting"; }
	var caught = ffChatNormalize("caughtthebigfish"), at = msg.indexOf(caught);
	if (at == -1) { return ""; }
	if (msg.substr(0, at) == "you") { return "own"; }
	return msg.substr(at + caught.length, 6) == "thanks" ? "assist" : "";
}
/** handles new game messages, the oldest first */
function ffBigFishEvents(events) {
	events.forEach(function (event) {
		if (event == "hooked") {
			//also when the big fish alert is off: never say "cast again" now
			ffIdleStop();
			ffIdle.since = 0;
			if (ffBigFish.mode) { ffBigFishStart(); }
		}
		else if (event == "assisting") { ffIdleStop(); ffIdle.since = 0; }
		else {
			if (event == "own") { ffBigFishStop(); }
			ffIdleStart();
		}
	});
}

/* The lines of a chat window are followed while they move up, so a message is only new if it came in at the bottom.
 * A line has: key (text to compare), time (or -1), big (it is the big fish message), born (when it came in, null if it was
 * there before or was scrolled into view) and done (it was handled). The lowest line is first. */
var ffTrackGap = 60000;//after this time without a readable chat it is not known what is new

/** seconds between two chat times, also around midnight */
function ffTimeDiff(a, b) {
	var d = ((a - b) % 86400 + 86400) % 86400;
	return d > 43200 ? d - 86400 : d;
}

/** the time at the bottom of the chat, a single misread time makes no difference. -1 if there are not enough times */
function ffChatClock(lines) {
	var times = lines.filter(function (l) { return l.time != -1; }).slice(0, 5).map(function (l) { return l.time; });
	if (times.length < 3) { return -1; }
	var first = times[0];
	return times.sort(function (a, b) { return ffTimeDiff(a, first) - ffTimeDiff(b, first); })[times.length >> 1];
}

/** how many lines the chat moved up (negative if it was scrolled back) and how well that fits, or null if nothing fits */
function ffAlignLines(prev, lines) {
	var best = null;
	var attempt = function (shift) {
		var same = 0, other = 0;
		for (var a = 0; a < lines.length; a++) {
			var p = prev[a - shift];
			if (!p || (!p.key && !lines[a].key)) { continue; }
			if (p.key && lines[a].key && ffChatSameLine(p.key, lines[a].key)) { same++; }
			else { other += ffChatDifference(p.key, lines[a].key); }
		}
		if (same && other <= same / 2 && (!best || same - other > best.score)) { best = { shift: shift, score: same - other }; }
	};
	attempt(0);
	for (var s = 1; s < lines.length; s++) { attempt(s); attempt(-s); }
	return best;
}

/** compares the lines with the state from the previous call and returns the new state, sets born and done of the lines */
function ffTrackLines(state, lines, now) {
	lines.forEach(function (l) { l.born = null; l.done = false; });
	var clock = ffChatClock(lines);
	if (!state) { return { lines: lines, at: now, debt: 0, scrolled: 0, lost: 0, unsure: 0, clock: clock }; }
	var recent = now - state.at < ffTrackGap;
	var fit = ffAlignLines(state.lines, lines);
	if (!fit) {
		//everything is different: many new messages, scrolled far or covered by something. Only the time can tell what is new
		lines.forEach(function (l) {
			if (recent && l.time != -1 && state.clock != -1 && ffTimeDiff(l.time, state.clock) > 0) { l.born = now; }
		});
		if (!state.lost) { state.lost = now; }
		if (now - state.lost < 5000) { return state; }
		return { lines: lines, at: now, debt: 0, scrolled: 0, lost: 0, unsure: now, clock: state.clock };
	}
	//debt is how far the chat is scrolled back. The same number of lines is not new when it is scrolled down again
	var shift = fit.shift;
	var known = Math.min(state.debt, Math.max(0, shift));
	var longago = state.debt > 0 && now - state.scrolled > ffTrackGap;
	lines.forEach(function (l, a) {
		var p = state.lines[a - shift];
		if (p) { l.born = p.born; l.done = p.done; return; }
		if (a >= shift - known || !recent || longago) { return; }
		//the lines before this were lost, so this can be an old part of the chat
		if (state.unsure && l.time != -1 && state.clock != -1 && ffTimeDiff(l.time, state.clock) < 0) { return; }
		l.born = now;
	});
	var r = {
		lines: lines, at: now, lost: 0, clock: state.clock, unsure: state.unsure,
		debt: state.debt - known + Math.max(0, -shift),
		scrolled: shift < 0 ? now : state.scrolled
	};
	if (r.unsure && now - r.unsure > 5 * 60000) { r.unsure = 0; r.clock = clock; }
	if (!r.debt && clock != -1 && (r.clock == -1 || ffTimeDiff(clock, r.clock) >= 0)) { r.clock = clock; r.unsure = 0; }
	return r;
}

/** true if a message with this time was handled before, for example in another chat window. Remembers the time */
function ffBigFishSeen(time, now) {
	if (time == -1) { return false; }
	ffBigFish.times = ffBigFish.times.filter(function (t) { return now - t.at < 3600 * 1000; });
	if (ffBigFish.times.some(function (t) { return t.time == time; })) { return true; }
	ffBigFish.times.push({ time: time, at: now });
	return false;
}

/** starts the alert if there is a new big fish message in the lines that a FFChatReader has read, lines is from top to bottom */
function ffCheckBigFish(reader, read, now) {
	now = now || Date.now();
	var lines = read.slice(-10).reverse().map(function (l) {
		return { key: l.key, big: l.big, time: Chatbox.default.getMessageTime(l.key) };
	});
	if (!reader.track) {
		//a chat window that was found again continues where it was
		var old = ffBigFish.oldtracks.map(function (t) { var fit = ffAlignLines(t.lines, lines); return { t: t, score: fit ? fit.score : 0 }; })
			.sort(function (a, b) { return b.score - a.score || b.t.at - a.t.at; })[0];
		if (old) {
			reader.track = old.t;
			ffBigFish.oldtracks.splice(ffBigFish.oldtracks.indexOf(old.t), 1);
		}
	}
	reader.track = ffTrackLines(reader.track, lines, now);
	var events = [];
	lines.forEach(function (l) {
		var event = l.done ? "" : l.big ? "hooked" : ffBigFishEvent(l.key);
		if (!event) { return; }
		l.done = true;
		var isnew = l.born != null && now - l.born < 10000;
		//always remember the time, also of old messages
		if (event == "hooked" && ffBigFishSeen(l.time, now)) { return; }
		if (isnew) { events.unshift(event); }//the lowest line is first
	});
	ffBigFishEvents(events);
	return events.indexOf("hooked") != -1;
}

/** forgets the chat windows, they are searched again. What was read is kept to recognise new messages, unless fresh is set */
function ffDropChatReaders(fresh) {
	var now = Date.now();
	var tracks = (ffChat.readers || []).map(function (r) { return r.track; });
	ffBigFish.oldtracks = fresh ? [] : ffBigFish.oldtracks.concat(tracks).filter(function (t) { return t && now - t.at < ffTrackGap; });
	ffChat.readers = null;
	ffChat.unreadable = [];
}

/**
 * Quick look for the orange message in the chat windows that ffPollChat has found. All lines are read only when something changed.
 * ffPollChat does the same check once a second with the lines it reads, that also works for other colours
 */
function ffPollBigFish() {
	if (!ffBigFish.mode || !ffChat.readers) { return; }
	ffChat.readers.forEach(function (r) {
		if (!r.readLines || r.offset == -1 || r.lost) { return; }//the older chat font is handled by ffPollChat
		try {
			var buf = A1lib.capture(r.area.x, r.area.y, r.area.w, r.area.h);
			var seen = [];
			for (var a = 0; a < 10; a++) {
				var base = buf.height - 5 - r.offset - a * r.font.line;
				if (base < r.font.up) { break; }
				if (ffHasGameText(buf, base, r.font, r.font.line * 7) && ffIsBigFishText(ffReadChatLine(buf, base, r.font, false, true).text)) { seen.push(a); }
			}
			seen = seen.join(",");
			if (seen && seen != r.bigseen) {
				var lines = r.readLines(buf, 10);
				if (!lines) { return; }
				ffCheckBigFish(r, lines);
			}
			r.bigseen = seen;
		} catch (e) { qw("failed to look for a big fish: " + e); }
	});
}

/** test shows it for a few seconds */
function ffBigFishStart(test) {
	var b = ffBigFish, now = Date.now();
	if (b.active && (test || !b.test)) {
		if (!test) { b.until = now + ffBigFishTime; }
		return;
	}
	qw("big fish alert" + (test ? " (test)" : ""));
	ffIdleStop();
	//the end of this one is a new reason to warn, and the time it takes is not the speed of fishing
	if (!test) { ffIdle.since = ffIdle.lastcatch = 0; }
	var running = b.active;
	b.active = true;
	b.test = !!test;
	b.started = now;
	b.until = now + (test ? 5000 : ffBigFishTime);
	b.catches = null;
	if (b.mode == 2) { ffBeep(); }
	if (running) { return; }//a real big fish during a test
	b.ticks = 0;
	b.misses = 0;
	if (b.el) { b.el.style.display = ""; }
	if (window.alt1) {
		try { alt1.setTooltip("BIG FISH - STOP!"); } catch (e) { }
		hideTackleOverlay();
	}
	b.timer = setInterval(ffBigFishTick, 500);
	ffBigFishTick();
}
/** closing is set when the app is closed, so nothing is drawn again */
function ffBigFishStop(closing) {
	if (!ffBigFish.active) { return; }
	ffBigFish.active = false;
	clearInterval(ffBigFish.timer);
	if (ffBigFish.el) { ffBigFish.el.style.display = "none"; }
	if (!window.alt1) { return; }
	try { alt1.clearTooltip(); } catch (e) { }
	try { alt1.overLayClearGroup("bigfish"); } catch (e) { }
	if (closing) { return; }
	//only show the tackle again if the panel is really there. The game can be closed, then the capture fails
	tackleOverlay.misses = 3;
	try { refreshTackleOverlay(false); } catch (e) { qw("could not draw the tackle after the big fish alert: " + e); }
}
function ffBigFishTick() {
	if (Date.now() > ffBigFish.until) {
		//no idle alert after this, the fish can still be on the hook
		ffBigFishStop();
		return;
	}
	var bright = ffBigFish.ticks % 2 == 0;
	if (ffBigFish.el) { toggleclass(ffBigFish.el, "bigfishbright", bright); }
	if (window.alt1) {
		try {
			//follow the panel, once a second is enough for that
			if (bright) {
				if (tackleMenuReader.find()) { ffBigFish.misses = 0; ffFindCastButton(); }
				else { ffBigFish.misses++; }
			}
			ffPaintBigFish(bright);
		}
		catch (e) { console.error("big fish overlay failed", e); try { alt1.overLaySetGroup(""); } catch (e2) { } }
	}
	ffBigFish.ticks++;
}

/** the number of big fish caught on the screen. A higher number ends the alert, when it is read twice so a misread doesn't count */
function ffBigFishCount(count) {
	var b = ffBigFish;
	if (count == null) { return; }
	if (count == b.nextcount) {
		if (b.count != null && count > b.count) { ffBigFishStop(); }
		b.count = count;
	}
	b.nextcount = count;
}

/**
 * true if there is a new catch at the top of the catch list. Both are the keys of the rows, the newest first and "" for a row that is not readable.
 * Rows that only became readable are not new
 */
function ffHasNewCatch(prev, rows) {
	var fits = function (shift) {
		var same = 0;
		for (var a = 0; a + shift < rows.length; a++) {
			if (!prev[a] || !rows[a + shift]) { continue; }
			if (prev[a] != rows[a + shift]) { return false; }
			same++;
		}
		return same > 0;
	};
	if (!rows[0] || fits(0)) { return false; }
	for (var s = 1; s < rows.length; s++) { if (fits(s)) { return true; } }
	return false;
}
/** ends the alert at a new catch, because then the line was cast again. Call it with the rows of the catch list during the alert */
function ffBigFishCatches(rows) {
	var b = ffBigFish;
	//the first seconds can still show the catch from before the big fish. After that a row counts when it reads the same twice
	if (!b.active || Date.now() < b.started + 3000) { b.lastrows = null; return; }
	var last = b.lastrows;
	b.lastrows = rows;
	if (!last) { return; }
	rows = rows.map(function (key, a) { return key == last[a] ? key : ""; });
	if (!b.catches) { if (rows.some(Boolean)) { b.catches = rows; } return; }
	if (ffHasNewCatch(b.catches, rows)) { ffBigFishStop(); return; }
	b.catches = b.catches.map(function (key, a) { return key || rows[a]; });
}

/** remembers where the Cast button is on the tackle panel. It looks different while the mouse is on it, so try this before it is needed */
function ffFindCastButton() {
	var pos = tackleMenuReader.pos, needle = FFMenuReader.castimg;
	if (!pos || !needle) { return; }
	//search again when the panel moved, the position of the panel can be corrected later
	var cast = ffBigFish.cast;
	if (cast && cast.ox == pos.ox && cast.oy == pos.oy) { return; }
	var img = A1lib.captureHoldFullRs();
	var x = Math.max(0, pos.x), y = Math.max(0, pos.y);
	var w = Math.min(pos.x + pos.w, img.width) - x, h = Math.min(pos.y + pos.h + 20, img.height) - y;
	if (w < needle.width || h < needle.height) { return; }
	var found = A1lib.findSubimage(img, needle, x, y, w, h)[0];
	if (!found) {
		found = A1lib.findSubimage(img, ffSolidPart(needle, 130), x, y, w, h).filter(function (p) { return ffMatchSeeThrough(img, needle, 130, p.x, p.y); })[0];
	}
	if (found) { ffBigFish.cast = { x: found.x - pos.ox, y: found.y - pos.oy, ox: pos.ox, oy: pos.oy }; }
}

/** the place of the Cast button. If the button was never found it is the bottom of the panel, it is somewhere in there */
function ffCastRect(pos) {
	var cast = ffBigFish.cast, needle = FFMenuReader.castimg;
	return cast
		? { x: pos.ox + cast.x + (needle.width >> 1) - 85, y: pos.oy + cast.y + (needle.height >> 1) - 20, w: 170, h: 40 }
		: { x: pos.x + 6, y: pos.oy + 238, w: pos.w - 12, h: 68 };
}

function ffPaintBigFish(bright) {
	var pos = tackleMenuReader.pos;
	if (!pos || ffBigFish.misses >= 3) { alt1.overLayClearGroup("bigfish"); return; }//panel closed
	var r = ffCastRect(pos);
	var time = 1500;
	var text = "BIG FISH - STOP!";
	var white = A1lib.mixColor(255, 255, 255);
	alt1.overLaySetGroup("bigfish");
	alt1.overLayFreezeGroup("bigfish");//no flicker between clearing and drawing
	alt1.overLayClearGroup("bigfish");
	alt1.overLayRect(bright ? A1lib.mixColor(225, 20, 20) : A1lib.mixColor(110, 5, 5), r.x + 2, r.y + 2, r.w - 4, r.h - 4, time, Math.ceil(r.h / 2));
	alt1.overLayRect(bright ? white : A1lib.mixColor(225, 20, 20), r.x, r.y, r.w, r.h, time, 3);
	if (alt1.overLayTextEx) { alt1.overLayTextEx(text, white, 16, r.x + (r.w >> 1), r.y + (r.h >> 1), time, "", true, true); }
	else { alt1.overLayText(text, white, 16, r.x + (r.w >> 1) - 70, r.y + (r.h >> 1) - 12, time); }
	alt1.overLayContinueGroup("bigfish");
	alt1.overLaySetGroup("");
}

/** low is the sound of the idle alert: two short lower tones */
function ffBeep(low) {
	try {
		var ctx = ffBigFish.audio = ffBigFish.audio || new AudioContext();
		var asked = Date.now();
		//the browser can hold back sound until the first click in the app, don't play it when it is too late
		ctx.resume().then(function () {
			if (Date.now() > asked + 1000) { return; }
			(low ? [0, 0.3] : [0]).forEach(function (wait) {
				var osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime + wait, len = low ? 0.1 : 0.25;
				osc.frequency.value = low ? 520 : 880;
				gain.gain.setValueAtTime(0.25, t);
				gain.gain.setValueAtTime(0.25, t + len);
				gain.gain.linearRampToValueAtTime(0, t + len + 0.1);
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.start(t);
				osc.stop(t + len + 0.1);
			});
		}, function () { });
	} catch (e) { qw("could not play a sound: " + e); }
}
window.addEventListener("beforeunload", function () { ffBigFishStop(true); ffIdleStop(); });

/* ---------- idle alert ----------
 * After a big fish, your own or one that you assisted with, you have to cast again. When a big fish is over and no new catch
 * comes in at the catch list, an orange box is drawn around the Cast button, with a text at the cursor and two low beeps. */
var ffIdle = {
	mode: 2,//0 = off, 1 = without sound, 2 = with sound
	waiting: false,//a big fish is over and there was no new catch yet
	active: false, since: 0, until: 0, timer: 0, ticks: 0, misses: 0,
	catches: null, lastrows: null, lastcatch: 0, gaps: [],//the time between the last catches in ms
	listat: 0,//when the catch list was readable for the last time
	counts: {}, el: null
};
try { ffIdle.mode = { "0": 0, "1": 1 }[window.localStorage.getItem("ff_idle")]; } catch (e) { }
if (ffIdle.mode == null) { ffIdle.mode = 2; }

/** how long it can take until the next catch, longer for someone who fishes slowly. There are 5 seconds to notice that it is over */
function ffIdleLimit() {
	var gaps = ffIdle.gaps;
	return gaps.length < 3 ? 20000 : Math.max(15000, Math.min(30000, Math.max.apply(null, gaps) * 1.5 + 5000));
}

/** a big fish is over. The chat and the counters both report it, so a second call shortly after the first does nothing */
function ffIdleStart() {
	var i = ffIdle, now = Date.now();
	if (!i.mode || ffBigFish.active || now - i.since < 15000) { return; }
	ffIdleStop();
	i.since = now;
	i.waiting = true;
	i.lastcatch = 0;
	i.timer = setInterval(ffIdleTick, 500);
}
function ffIdleStop() {
	var i = ffIdle, active = i.active;
	i.waiting = i.active = false;
	clearInterval(i.timer);
	if (!active) { return; }
	if (i.el) { i.el.style.display = "none"; }
	if (!window.alt1) { return; }
	try { alt1.clearTooltip(); } catch (e) { }
	try { alt1.overLayClearGroup("ffidle"); } catch (e) { }
}
function ffIdleTick() {
	var i = ffIdle, now = Date.now();
	if (i.active ? now > i.until : now - i.since > 120000) { ffIdleStop(); return; }
	if (!i.active) {
		//without the catch list it is not known if there was a catch, or the game is over
		if (now - i.since < ffIdleLimit() || now - i.listat > 3000) { return; }
		//without the chat a new big fish is not noticed, and casting again would throw it away
		if (!ffChat.readers || ffChat.empty > 2) { return; }
		qw("idle alert");
		i.active = true;
		i.until = now + 15000;
		i.ticks = i.misses = 0;
		if (i.mode == 2) { ffBeep(true); }
		if (i.el) { i.el.style.display = ""; }
		if (window.alt1) { try { alt1.setTooltip("NOT FISHING - CAST AGAIN"); } catch (e) { } }
	}
	var bright = i.ticks++ % 2 == 0;
	if (i.el) { toggleclass(i.el, "idlebright", bright); }
	if (!window.alt1) { return; }
	try {
		if (bright) { if (tackleMenuReader.find()) { i.misses = 0; ffFindCastButton(); } else { i.misses++; } }
		ffPaintIdle(bright);
	} catch (e) { console.error("idle overlay failed", e); try { alt1.overLaySetGroup(""); } catch (e2) { } }
}
function ffPaintIdle(bright) {
	var pos = tackleMenuReader.pos;
	if (!pos || ffIdle.misses >= 3) { alt1.overLayClearGroup("ffidle"); return; }
	var r = ffCastRect(pos), text = "CAST AGAIN!", color = bright ? A1lib.mixColor(255, 150, 30) : A1lib.mixColor(255, 230, 150);
	alt1.overLaySetGroup("ffidle");
	alt1.overLayFreezeGroup("ffidle");
	alt1.overLayClearGroup("ffidle");
	alt1.overLayRect(color, r.x, r.y, r.w, r.h, 1500, 4);
	if (alt1.overLayTextEx) { alt1.overLayTextEx(text, color, 16, r.x + (r.w >> 1), r.y + r.h + 12, 1500, "", true, true); }
	else { alt1.overLayText(text, color, 16, r.x + (r.w >> 1) - 50, r.y + r.h + 2, 1500); }
	alt1.overLayContinueGroup("ffidle");
	alt1.overLaySetGroup("");
}

/** the counters on the screen. One more big fish or assist means that it is over, when it is read twice */
function ffIdleCounts(read) {
	var over = false;
	["bigcaught", "assists"].forEach(function (key) {
		var c = ffIdle.counts[key] = ffIdle.counts[key] || { count: null, next: null }, value = read[key];
		if (value == null) { return; }
		if (value == c.next) {
			if (c.count != null && value == c.count + 1) { over = true; }
			c.count = value;
		}
		c.next = value;
	});
	if (over) { ffIdleStart(); }
}

/** call it with the rows of the catch list every time they are read, the newest first */
function ffIdleCatches(rows) {
	var i = ffIdle, now = Date.now(), last = i.lastrows;
	i.listat = now;
	i.lastrows = rows;
	if (!last) { return; }
	rows = rows.map(function (key, a) { return key == last[a] ? key : ""; });
	if (!i.catches) { if (rows.some(Boolean)) { i.catches = rows; } return; }
	//the first row is also different when the list was not readable for some time
	if (!ffHasNewCatch(i.catches, rows) && !(rows[0] && i.catches[0] && rows[0] != i.catches[0])) {
		i.catches = i.catches.map(function (key, a) { return key || rows[a]; });
		return;
	}
	i.catches = rows;
	if (i.waiting) {
		//the first seconds can still show the big fish itself
		if (now - i.since > 3000) { ffIdleStop(); }
		return;
	}
	if (i.lastcatch && now - i.lastcatch < 60000) { i.gaps = i.gaps.concat(now - i.lastcatch).slice(-6); }
	i.lastcatch = now;
}

/* ---------- rewards ----------
 * The prices in the shop of the Fisherman. Tokens are spent, medals are only needed and you keep them.
 * needs is the reward that you must have first */
var ffRewards = [
	{ n: "Fishing hat", tokens: 140, medals: 0 },
	{ n: "Fishing jacket", tokens: 140, medals: 0 },
	{ n: "Fishing waders", tokens: 140, medals: 0 },
	{ n: "Fishing boots", tokens: 140, medals: 0 },
	{ n: "Beginner's tackle box", tokens: 110, medals: 20 },
	{ n: "Basic tackle box", tokens: 230, medals: 50, needs: 4 },
	{ n: "Standard tackle box", tokens: 470, medals: 110, needs: 5 },
	{ n: "Professional tackle box", tokens: 900, medals: 230, needs: 6 },
	{ n: "Champion's tackle box", tokens: 1860, medals: 500, needs: 7 }
];
var ffProgress = { tokens: 0, medals: 0, gametokens: 30, gamemedals: 3.5, owned: [] };//owned has the names
try {
	var ffSaved = JSON.parse(window.localStorage.getItem("ff_rewards")) || {};
	["tokens", "medals", "gametokens", "gamemedals"].forEach(function (key) { if (ffSaved[key] >= 0) { ffProgress[key] = +ffSaved[key]; } });
	if (Array.isArray(ffSaved.owned)) { ffProgress.owned = ffSaved.owned; }
} catch (e) { }

function ffSaveProgress() {
	try { window.localStorage.setItem("ff_rewards", JSON.stringify(ffProgress)); } catch (e) { }
}

var ffRewardTitle = null;//"FISH FLINGERS REWARD SHOP"
A1lib.imageDataFromUrl("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANEAAAALCAIAAABu/f/xAAAQJ0lEQVR42u2YeVSUV5bA731fbXxVX+3sssiigBFBhPSMCiYaJRO3colpRzGddCaZiE6n0z0n9qTndNJRpzsdY07IYmczesbJxL3breMScEdFXAE1BtmXogpqBWp5b/54xUdhcs78PecMh8Mp7ve+e393effdVzgxM40xBgAMIn8QkPH/ABARABgDYIyyiJhRQAKCgJQCICBC1A8qFCQcZhFViIwxxhgAjigEBKSM/q/6kQACAgJjERMIGFkPgCPACPj//P+3+BUMoHJZYUV5HgB02L16rcrtCyzecLByWeGa8jyPP7Bp56WTl1uA4NyiNFtpFgAkx0rbj9za9+299c8UrSnPc/sDm3fUnrjSAgCVSwvWPDnJ4w9s3nnpZF0rEoQwsAjKGEOSVuXxBWy/OVi5tLCiPM/jD7y/p35fzT0AhgQAcN2yQq5q087ak5dbJVG1+aWZGz4+4x0McoclUVW5tMBWmrX/9Hf/sfMSYwwRK8onzZmWKokqrr+pxblh21kEVrl8arTpxgeOl/94gvPLwpNXWt7fXe8ZDBKMZHJOcdqiGZnAWHKstOPo7f1n7gMwQCBAKDBgwOFlDScut1Ttuer2BwAQAdYtK6x4cpL8tOmBs3LLSR4Ejz9Q8daxDruXx/9yQ/fFhi5ELMlN3PzSjNqG7s07a92+wEidsMrlU2sbumpvd/H4MAYv2wqffWpSNHzVnnqXLxAKUYK4diwYAHTavSeutO44djuaX9b/UH6/PHp7f809zu/xBzbtqD1xpZUBVC4pqHhypCqutAKgTlSteTJvdlEqAOi1qhNXWqv21rt9AUCoXFK45sk8jz/QYfcmx+pqG7o2fVnr9g8TRKjaew0AquseTFrxfobtvc8O1j1o6/xg7zUAqGvs/PPucx7fYEluwuaXZr6+rWbxr79a9trXNBTw+H3v//dVALja2Lltz3mvbxAR5bc+3n3O7fHRMKWUAUNEgLGGMm3vfXawrrm1s2rklXd2VHu8PkQiEIEQ8uG+61y+bfd5r2/QIKlL8hLeXV8qahSAgABef2DjlxcB4I1tx7vtDgCo+uXsOdNS//ntY0UV2zJt7/3245NZyfquHjsgVu2tjzZ97PzdLnsf5+fCNz6ptpVmzy0eRxllAJSy4pz4jS9Mf/2jau5yKDjscnsJksiWByQEoz1645PqJWXZc4tTAJAQQgip2ndtrNE77V29VXuvtfa4JVF1o7E5FAwhgq0065k52f7BIURsbHFIourFjfvvNneySEMBSau2lWatnDNhaHgYkRDkyusfgn9i2jjGGCIwgPf3RPm7+L3HXvyi9lZr5dKCzzfMlUSVzB/pf4gP5TccHHZ7/Zy/rrHzz3vO+/yDBHFUsvuc1+vXi6oPfvl4klU788UvC1Z9ZPvXrx4rHLdv48JEq4iAH+6PLJ7+/CdvflozZ1raslkZjAFhDBgL84IXRU3W+ORDte0GvSR3bLVaJenEnDQLAIgqFh9rDhP18boOSikIkTUatUqniwHGi2FEIsZQShmjkV4rN2AAMUaTkZZ8+FKHQS/JQrVaZdDrIm0cR6QAGo1KkkT+f35W/PZ/mxdvFrkugRC+xmzULynLKslNeOXdY433uxLjYzPSkm+3+Y5fbhkajnQL2fT41KRDF9vFGLXML8ZoTt/qBYCfTEpyuX2MUmAsJ9UMAKKaxVlNYVSfqOsI03DkvGAPnWggxmjO3LKPaPBG+Ed8EEVNRmry4doOrRgDANX17QAwOSuOCKQ4J0ESVdPzU/QaBIC5JWm1DV0Olz8+zjLiHbOVZjGA6fkp4ywxOFonUfA3I6bdbh8Acv6Rp+r01ERBrdv69fVd39x6JCN2Vn58OEyj+BkAROeXEs3J+s4wpTK/WqOStOJoEAHUapVOJ9pKs3LSzL/54HgwFBqfmuQJKDbtuGjQqZfOHB8KhSBqcc1NOwDkpVv7B9wEAAgR5MeUgl6rtpj0URMCIMLlpm4AOPD2TyuXFjIGgwFqMEiRTT+yCgAYslEJQb4jI20BEUfWIyIRiCSqrGYDyt4jHxeQAaOUjWZsZJJw+wK/2HI0LcGw4/XyoglxBOUKB4LEVprt9g1fuNESH2dRqRRc/unhBkkn4tihhzHQiyqzyfBD/uqrzX7/ICIiwUsjLq9bNhUQhoLMaNCPOIJE4KHDKETCNfj8g5xfdo2/pNeqzWYDIp6sawOAxWW5w8MBW2nWnlN3AGDFnLxgMDQtJ+Hwue9EUcMLjhBERFtp1rp3vgGAZ57IGxoO8nLCKJf45+qrzb7BQT5joAwGyJ1TqZR7apoBYP6MbJfbK/PzqI/JLzDfUNig1z7Ej4hAcDSDiItLs9p63Hdb7HEWM19cc70TABaV5jj7XdElpNeqAODa3e6h4QARBMKDNaso/cKnz+3buLCiPI8yJucTARhlDc2OX1V9O+AZen5B/tb1pYSgQhA40qyi9AufPbd/06L9mxft37RoTJkQRERCCEYKEPn685/+bM+b8yvK80Kh8GjoItOu3PZH9yEDRhnTa1U7j9z4065LRp1m00szJmeYuJ8D3iFAzEkz93uGBEI0ahVipB4ZZXFWE6O8iCOoBzYvWreskDI2ahrRVpZ9qbF7639d1IoxSAgi3mnt//UH1dzld9eVIUGlQohsC4IszLh+GXLxzAxZA+enjMn+7t24YO2SKeFwGIA1tTja7Z5ZRekEwyV5Ca9s/dvN+73Pzi8AGizJTdj37W29Tivzl+QlePyBI2cbL9zqfHZ+AdAAIgccLfdoeEIij+X4yfHvcvgAwChpPD6/zI/4cH7fXVdKCAqEPMS/d+OCfW8tkHPCgCXH6iilSqVCqVKOVCV22L1GSePx+qMzuHpeXmOLY+tXFzRqFWFhxquruu7BlJUfznrpi+t32h3OAXnCZAwYAhJy+nrn068fqLn6YHp+SkGGQT6w+IsFqz7iv9Enjnxh4iWAPzDk7HdRysacUsBGLkVR3Z9FIMOU7q7+bv27x42S5u21syaPNwHAgGeI71qDVk0Ewi9rjxelnNi6rPaTlYtmZHL+aNNn6r/v6+vnJmYVpV/49GcbVpUcOntPK8ZYTAbZcM21zhW/PVhz9cH0/HFTxus5P+XtgSBjkTmcl/KG1Y8eOntXjNGYTXrOzyvvB0YBEU/VtaUnGl/9acmJy63+wcHDF1uMkuZfni5qbHF29bp0OpEB4/pXz8tLsmqvfPlPj2RYAWBJWTZjoxHjnWLDquIo+IcusqPx583mQecADVOZn/IG81B+xxse4v/R/Hb0edMSjUadBnBMS7t+rydMqYy5dllxU2v/U698NRSgJpOewOjxAloxJi4u7uxth1KpBDamDB4vHAeA7kH2u89rASDRInp9ftk5rRiTNT4lM31cZvq4qCEh0roFvikRKR1db7XGVl/vUSoVjEXtSCT8vGNR8wpvmeOsOnlZbaP9+U1HAeCT18q5RKkSrjT1GCXNghkTCCGAePJK6637dgD4wxenXC4vDVPZtMViPX3LrtGoo/fAX07fefOFmfP+Lhv5pMFgdlEqIegapG98cYm77HL7KKXAGKUADOSZKUpDafnfT5D55bNCFDVmi+X0Lbtao+Zb6GRdKwBU/MOUz/96VdJpv73W7vYNr3mq4EBNk0ajFgSB60+O1eWkmR997vPCVR9n2N4b8Aw9O79wwOWJ9JQfwAOCzC8HT47/tInxALD9UL1SqZD5GcMfya9V9Pr80fwZacmZ6eMy0pKja+5UXSsAPDU9iwFTCoJASEqcXhJVB2uaNGqVHJ8P9lz++vgNtVqdnpKkFBQkOnbID0SBWMwG3jn4plQohPXLCwWkDCA1ycBdDQRDY/sTLy4haopApSColEqFgiASQIToloagVCrMJpNCIfCGj4gMYGK6yVaaTRCihwn5JaOk4R9uPeh/8Y/fDHiGImNoiP5hV11rt2vLL+b9JC9OEAgRCNcMABazQaWKWGHAAGFp2YSUREv0Zqs60HD2etuW9bMnp+v5mrVLCxRIVUplZoop4nIgiIj8fAQEIhBBUEZpuH3metuW9bPzM8wRfhzDvKQsO3XEaFOLs93uuXa3+8zV+0aD5HIPnbraDgC7jtZLkpbzE4EsKZt4qaGr1+nOzkjJGp9SXd+enmickmmOjrtWjKk6GIHPz7AAC3N+Oao8/sW5Ca+tKv5bbfOBmiajQZL5FQrhR/MbDIVg7D2JT4rRkh1HG9t63L974bFxZjUFFAR82ZZf29C1Zdd5vaSLLqH4WJPRoGMADJlgtRhXz8sryU0wShoGcK/drUAkRPjHJ3KKc+ONkgYR7nd6p09OWr986pLS7NlFqb/ffuHI2cZ4q/m5+ZOLcxP4mrvtHqDs5SWTp2TFGiUNIN7t8CAiozQ0Ummry3O5ISR4r8NDKRACq+flFufGJ1h0P19YYCvLrpiX9+G++uYOxwuLCktGlbvXLinISDIYpZj2Pp93MAgM+r2BYxe/fyTdvP3QNavF5PYN/fX8/WAgsGhm1rqlU22lmZKo+suZO0fO3U2Itawuz52Ww60U2sqyZ+Ynv7Pr4s8XTCnJi5i42Txw7mZnsiXm1ZWPGrXKG987Hs1NXLe8cOH0jFlTU97afuHwmca4WLNCoVAIRKFQMMYohYry3EiUCDS0uM7e7EqyaH618lGjTnXze8czsycW5yZEjJZmz5yS/Kf/vKBUKggiMFArFQdPNzR3uqwWIwA2d7p0McKuYzdSk+IFhYIxtmpu7orZE5yuwdPX2rVaEREthpgZ+Uklk5K7+ryPTU2Vg3/zwcC5G13JlphXV5YYdaob9/tWzMkpyU1IsOieX1iwcEbm049nZyQZqvZe/e2H30g6MTE+lvMTAoggEPLD/MaNyS/eaXPx718j+QVsanMFQuEjF5uHh4fWLy9eMXvCvJL0K029/77tVJhhYoJ11Vw53XC/08t7LaMMJ2alAYCz32139AuEmI0Gk1kSiKBQYK/d1WN3CAKJs5isZmNzW+fg0DAhBADirGa9XgcADudAr90pEGI2GywmA2PM7uh39rsJIbEWU7zVGB451nkf73MM2B39gkBiLUaL2YQAiNjn6O/qdQCAIBBCSDAYSk9NionROBwDvX1OgRCL2Wg2Gzo6ez1en1Gvs5iNSpUSGDBGg8FQZ7c9LSWRl3U4RJ0ul39wOBgMCkQAAJ02JiUxjjLW6xjosY9aoZROyEp/iD8UDvf0Ojxev17SJSfEtnV2Dw4Ncz2xsWa9TqRhxpDy+FCKCNDnHOjudQgCsZpNFrNhOBCw9/W7PT6jUR9nMfe73PY+56jRMM3KSOHRBwYO54BSqZB0IocPBkP2vv7ERKusv88x0OfsFzWalKR4IhDKmMM50GN3KpWKuFhLMBjstTsFgZhNBovJEKa0u6fP4/Ub9TqzyeDzD8n+CkRgACqlwiDpdFJMND//NoEy9iP5ZdDnHLD3cRNGi0lPGetz9Dv73VxiNkp8yHb2u/ilQSBEpxPNRoNaLXB+XkKxZpPVYqSMhUKh/wGObWYTY9XczQAAAABJRU5ErkJggg==").then(function (img) { ffRewardTitle = img; });

/** reads the open reward shop -> {tokens, medals, box}, or null. box is the number of the tackle box that is for sale, or -1 */
function ffReadRewardShop(img) {
	if (!img || !ffRewardTitle) { return null; }
	var pos = ffFindSeeThrough(img, ffRewardTitle, 200)[0];
	if (!pos) { return null; }
	var font = ffChatFonts[2];
	//x and the baseline are relative to the title
	var read = function (x, base, w) {
		x += pos.x;
		var y = pos.y + base - font.up - 1, h = font.rows + 2;
		if (x < 0 || y < 0 || x + w > img.width || y + h > img.height) { return ""; }
		var line = ffReadChatLine(img.toData(x, y, w, h), font.up + 1, font);
		return line.chars && line.cost / line.chars < 1 ? line.text : "";
	};
	var number = function (text, label) {
		var m = text.match(new RegExp("^\\W*" + label + "\\W+([\\dOlI|][\\dOlI|,. ]*)$", "i"));
		return m ? +m[1].replace(/[lI|]/g, "1").replace(/O/g, "0").replace(/\D/g, "") : null;
	};
	var tokens = number(read(-142, 304, 240), "Fish tokens"), medals = number(read(108, 304, 236), "Medals won");
	if (tokens == null || medals == null) { return null; }
	var title = ffChatNormalize(read(112, 150, 204)).trim();
	return { tokens: tokens, medals: medals, box: ffRewards.findIndex(function (r) { return ffChatNormalize(r.n) == title; }) };
}
/** fills in what was read, returns true if something changed */
function ffUseRewardShop(shop) {
	var have = ffProgress, before = JSON.stringify(have);
	have.tokens = shop.tokens;
	have.medals = shop.medals;
	if (shop.box != -1) {
		//the shop sells the next tackle box, so the ones before it are bought and the others are not
		var last = shop.box == ffRewards.length - 1;//it is not known what the shop shows when you have them all
		ffRewards.forEach(function (r, a) {
			if (!r.medals) { return; }
			var index = have.owned.indexOf(r.n);
			if (a < shop.box && index == -1) { have.owned.push(r.n); }
			if (a >= shop.box && index != -1 && !last) { have.owned.splice(index, 1); }
		});
	}
	if (JSON.stringify(have) == before) { return false; }
	ffSaveProgress();
	return true;
}

/** what is still needed for these rewards together, including the ones that you must have first */
function ffRewardsLeft(list, have) {
	var need = [];
	var add = function (index) {
		if (index == null || need.indexOf(index) != -1 || have.owned.indexOf(ffRewards[index].n) != -1) { return; }
		add(ffRewards[index].needs);
		need.push(index);
	};
	list.forEach(add);
	var tokens = need.reduce(function (sum, a) { return sum + ffRewards[a].tokens; }, 0) - have.tokens;
	var medals = need.reduce(function (max, a) { return Math.max(max, ffRewards[a].medals); }, 0) - have.medals;
	var games = function (left, each) { return left <= 0 ? 0 : each > 0 ? Math.ceil(left / each) : Infinity; };
	return {
		tokens: Math.max(0, tokens), medals: Math.max(0, medals),
		games: Math.max(games(tokens, have.gametokens), games(medals, have.gamemedals))
	};
}

function ffDrawRewards(parent) {
	var have = ffProgress;
	var save = function () {
		ffSaveProgress();
		ffDrawRewards(parent);
	};
	var input = function (key, label, title) {
		var el = eldiv(":input", { type: "number", min: "0", step: "any", title: title });
		el.value = have[key];
		el.onchange = function () { have[key] = Math.max(0, parseFloat(el.value) || 0); save(); };
		return eldiv("rewardinput:label", { title: title }, [label, el]);
	};
	var cells = function (left) {
		return [
			eldiv(":td", [left.tokens || "-"]),
			eldiv(":td", [left.medals || "-"]),
			eldiv(left.games ? ":td" : "fishdone:td", [left.games == Infinity ? "?" : left.games || "ready"])
		];
	};
	var table = eldiv("nistable:table", [eldiv(":tr", [
		eldiv(":th", { title: "Tick what you already have" }, ["Have"]), eldiv(":th", ["Reward"]),
		eldiv(":th", { title: "Tokens you still need, together with the tackle boxes that come before it" }, ["Tokens"]),
		eldiv(":th", { title: "Medals you still need. You keep them when you buy something" }, ["Medals"]), eldiv(":th", ["Games"])
	])]);
	ffRewards.forEach(function (r, a) {
		var owned = have.owned.indexOf(r.n) != -1;
		var check = eldiv(":input", { type: "checkbox" });
		check.checked = owned;
		check.onchange = function () {
			have.owned = have.owned.filter(function (n) { return n != r.n; });
			if (check.checked) { have.owned.push(r.n); }
			save();
		};
		table.appendChild(eldiv(":tr", [
			eldiv(":td", [check]),
			eldiv("rewardname:td", { title: r.tokens + " tokens" + (r.medals ? ", needs " + r.medals + " medals" : "") }, [r.n])
		].concat(owned ? [eldiv(":td", ["-"]), eldiv(":td", ["-"]), eldiv("fishdone:td", ["have"])] : cells(ffRewardsLeft([a], have)))));
	});
	var all = ffRewardsLeft(ffRewards.map(function (r, a) { return a; }), have);
	table.appendChild(eldiv("rewardtotal:tr", [eldiv(":td", [""]), eldiv("rewardname:td", ["Everything"])].concat(cells(all))));
	elput(parent, elfrag(
		eldiv("rewardinputs", [
			input("tokens", "Tokens", "The fishing tokens you have now"),
			input("medals", "Medals", "The medals you have now"),
			input("gametokens", "Tokens/game", "How many tokens you get in a game on average"),
			input("gamemedals", "Medals/game", "How many medals you get in a game on average")
		]),
		table,
		eldiv("legend", [all.games && all.games != Infinity
			? "Everything: about " + Math.ceil(all.games / 2) + " days with 2 games a day. You can hold 2000 tokens at most."
			: "Tokens are spent, medals are kept."]),
		eldiv("legend", ["Open the reward shop in the game to fill in your tokens, medals and tackle boxes."])
	));
}

/* ---------- the clue of the Fisherman ----------
 * "You'll find turbulent bass at the river. They've been sighted far from the shore, so attach lots of weights to your line
 * to reach them." The window is found by its title, the text is Noto Sans (12.5px) in the same format as ffChatFont */
//only the characters that the Fisherman uses
var ffDialogFontInfo = { glyphs: ffFontGlyphs(ffChatFontMiddle).filter(function (g) { return /[a-z.,'!?-]/i.test(g.chr); }), rows: 13, up: 9, space: 2, weight: 1 };
var ffFishermanTitle = null;
A1lib.imageDataFromUrl("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEsAAAAKCAIAAABzKDR0AAAGlUlEQVR42o1UbVBTVxp+z01yE5J783HzKRQSRCTcXUmUD7u7UyyrXWI7o4BtZ1ASO51OO1t01u2oo3ZnZ2dntLv9Ue0HtXY6tYI7dXZGoK1TtesqKDosaouLBGYUlwgEJJCQr5vkAvf0xyUX/Lfn/HvP834873neF5WscQBgEA8GDIAAEIEAAGMMGDACJL6jJRRCCACwgCULxoAQYAwrQwFauhjjrBOsTERIWUSLmGgFDCEkxUQI/Z/Ip0vCcp+HbW5wxTk+luS1GvLIqZ6+oantzxUdbqoaDoT/9o/bw4Fwnpk61FQJALSaBIDXjl72etjmBtdwIPze2b6h0fBG1tbc4Hbamffa+jquP/RtZfc0uGMcH0/yWg15+LMbfUNTPs8vmhvccY4HgIlQoqW9//bwNAAQBMIY0xryUFPlu5/fzPLHAPDxvpq9x69lq0YiEhB8sq/myOc34xwvIb86Urv3+LUYlxG57dnh9nnY1kv+T873E22X/ABw/qq/rLGl5u0zt358wHHpzusPAaB34PGlnsF0hv/ojzW9g8G6A+c2N7fe9o+PjgVFr96Bx5d7BjM83+efGhgJAcDfT/87Gku0XvQDQPtV/7rGlvqD5y7euJ9KZc5cHBQTObYdz2T4/Y3lySSHsQAYI4SeMdObywtWW1SiWBAgn4etLLXFYnNLkskiq0ptlaW2Gpd1URCWRALgtDNfHNpC5SgAACFoae8HgA/aumdmIwTO/ixNqWWkBstzSFKBsgpQKckclVKrJqtdeSWFlvw8a0vHoEpJSl4qJakiSQxYIZeJFr2OksRCU+p4RqGhdaSSlPRDU+r/TSUAYCo0C4AEjDEGZ4EBAA56f5XkUiJJn4cFAItetSgI4h+KSG8tG0vyO2t/OReNS+0AAJ1G+eWhFzQq+bLyAbQ0RYjPdZuc10/5rpx4mdGp5XLZssQxBoBP2++5iq1XP955cGcFrSFtVhNCRNZrd/uxbR3Htm+uKJBmTBy5uk3OG6d2X/lwh9mgkREEWjE3Tjvzftstsd8IIYyFXJNmbDruXmt7lrUAgLeWnQglAMCxSs/z8wghEZlrUjvthqOnbzhW6atduVn9AgC89tcOHaVqP7bNyqiX5xOAEMvp7B5ev+uzE1/3/nR/ZFEQpB4AQhhDZ8/I68e+77o72rCpeN8rLpzl0Nk9vH7XSXfTSXfTyY6uIWnFiEd8PfF1b//gIwEL4vaq2+S8d/ZNUa5mk2FphwDKNVPvt92aS6Sbd1QkEqm66qLDJ68BgHvtKp5fEAQsIn217PmuB198cyeWzHg9ZYlEStpgXXdHD7R0AYbWdz1WfQ4AjE7OCYAJCUHTmgv/GWcMOhlBwFMHlxQYhsfi+z7qutDz4KVfr5l8EpIWGU1pCu15RY58LUUtNzQbgKLUUkyxa53dw/UHzzntzJ5XqmiNGjDGggAInAXMyETkywsD7rW2T/dv6fpx7OZPj2JJ3pGr5+d5gkCAMaWS11Wv+W15fv/Z3yOEni935JtVMgLlW2gx3f3A3IGWbgBo+/OL2SFSEstLHAMAMAbt0+wAAJrrXVwqrVbnLALRc28sFk8uKw4BQRAIAcqyksmXBKmnVQghhNCrL6xbGfJRMPbhP+/+6fXnNjrNS3OEIc9MPQiEWi/5x57EqtcXHD3dpaWp4GyyMFc/P78g6qK+uvjKncdljS0bfKdq3j4DAG/Vb+DSvNRuAqGB0UjjX76TypMRhOydXb+pdFr1tCo0xwXDKZGV18NWsTbROBlOv/js6v2NFXXVRbEk/4cPLi8KeO+rG5e8ItxkJF1awHhrS2k1qSIV/kDU+7vSylKb02FqeL7kze1l9x7O3PGPv7HNVVVq09Oqh+OR7v9O4cWFPS+XWw05gem4byvrWmN+NBEOhvlIPDM4Mvlt91BBnnVLhX1DiU0hJwZGwt5advdWdjQY+aFv1J6fK1Mo1602bqksXFxYcBVbyorMKlLhD8QQQIpf/NedAGvXf3Wh32IyIOfawnAkOh0KKxRyk9GgpTUi/9lINDQTUSjkZqOBptRjwSeZNE/ICJWStJqNMrksEolNz4RJhcJqYXSUhsvMj09M8fPzJqPeYmJmZuemZ8IAoFDIBUGwmBidlpJiWs1GSpMTmonMReM0pWYMumgsMRuJWi1GvZaKJ7h0JmNmDIBgPDid5FJGRmc2GmbD0XAkqlbn5NpM4heNBZ9wXJrRawFBOBIzGfU2MyMAIgAyPD8enC52PPMzbA/xNbWbyh0AAAAASUVORK5CYII=").then(function (img) { ffFishermanTitle = img; });

/** the text in the open Fisherman window, or "" */
function ffReadFisherman(img) {
	if (!img || !ffFishermanTitle) { return ""; }
	var pos = ffFindSeeThrough(img, ffFishermanTitle, 200)[0];
	if (!pos) { return ""; }
	//the text is centered between the portrait and the right edge, above the continue button
	var x = pos.x - 83, y = pos.y + 25, w = 358, h = 75;
	if (x < 0 || x + w > img.width || y + h > img.height) { return ""; }
	var buf = img.toData(x, y, w, h);
	//the number of lines differs. The lowest row of the normal letters has a lot of dark pixels and the row below it almost none
	var rows = [];
	for (var a = 0; a < h; a++) {
		rows[a] = 0;
		for (var b = 0; b < w; b++) {
			var i = (a * w + b) * 4;
			if (Math.max(buf.data[i], buf.data[i + 1], buf.data[i + 2]) < 90) { rows[a]++; }
		}
	}
	var lines = [];
	for (var base = 9; base < h - 3; base++) {
		if (rows[base] >= 6 && rows[base + 1] < rows[base] * 0.3) {
			var line = ffReadChatLine(buf, base, ffDialogFontInfo, true);
			if (line.chars && line.cost / line.chars < 1.3) { lines.push(line.text); }
			base += 10;
		}
	}
	return lines.join(" ");
}

/** the text of the Fisherman -> {fishtype, location, hook, dist or bait}, or null if it is not a clue. The numbers are the same as in ffParseChat */
function ffParseFisherman(text) {
	//an m can look like rn
	var normalize = function (str) { return ffChatNormalize(str).replace(/rn/g, "m"); };
	var msg = normalize(text).replace(/[^a-z]+/g, " ");
	//every clue starts with the fish and its location, what follows is about the tackle
	var m = msg.match(new RegExp("\\b(" + fishtypes.map(normalize).join("|") + ")s? (?:\\w+ ){0,3}?(" + ["dock"].concat(locations.slice(1)).map(normalize).join("|") + ")s?\\b(.*)$"));
	if (!m) { return null; }
	var r = {
		fishtype: fishtypes.map(normalize).indexOf(m[1]),
		location: Math.max(0, locations.map(normalize).indexOf(m[2]))
	};
	var rest = m[3];
	//the words are normalized in the same way as the text
	var has = function (words) { return words.split("|").some(function (w) { return (" " + rest).indexOf(" " + normalize(w)) != -1; }); };
	var options = [];
	var option = function (type, value, ok) { if (ok) { options.push([type, value]); } };
	if (has("shore|weight")) {
		//"not too far from the shore" is not far
		var medium = has("not too far|fair distance|few");
		option("dist", 1, !medium && has("close|much"));
		option("dist", 2, medium);
		option("dist", 3, !medium && has("far|lots"));
	}
	else if (has("wriggling|leaping|fluttering|shellfish")) {
		option("bait", 1, has("wriggling") && has("red"));
		option("bait", 2, has("wriggling") && has("brown"));
		option("bait", 3, has("leaping") && has("brown"));
		option("bait", 4, has("leaping") && has("green"));
		option("bait", 5, has("fluttering") && has("green"));
		option("bait", 6, has("fluttering") && has("grey|gray"));
		option("bait", 7, has("shellfish") && has("grey|gray"));
		option("bait", 8, has("shellfish") && has("red"));
	}
	else {
		option("hook", 1, has("normal"));
		option("hook", 2, has("small"));
		option("hook", 3, has("double|nibble"));
		option("hook", 4, has("wide"));
		option("hook", 5, has("metal"));
	}
	if (options.length == 1) { r[options[0][0]] = options[0][1]; }
	return r;
}

var autoread = true;
/**
 * New version. An open app keeps the files it started with, and Alt1 can keep old files for a while. So the app looks at
 * the start and every hour whether there is a newer version, and shows a bar with an Update button then.
 * The version is the ?v= of app.js in index.html for the app that runs, and the one of appUrl in appconfig.json for the newest.
 */
var ffVersion = { el: null, text: null, now: 0, newest: 0, busy: false };
(function () {
	var tag = document.querySelector("script[src*='app.js']"), m = tag && /[?&]v=(\d+)/.exec(tag.getAttribute("src"));
	ffVersion.now = m ? +m[1] : 0;
})();
function ffCheckVersion() {
	if (!ffVersion.el || !ffVersion.now || !window.fetch) { return Promise.resolve(); }
	return fetch("appconfig.json", { cache: "reload" }).then(function (answer) { return answer.json(); }).then(function (config) {
		var m = /[?&]v=(\d+)/.exec(config.appUrl);
		if (!m || +m[1] <= ffVersion.now) { return; }
		ffVersion.newest = +m[1];
		//the solver starts over with the page, so not in the middle of a game
		ffVersion.text.textContent = "Version " + ffVersion.newest + " is out. Update after your game, the app starts over.";
		ffVersion.el.style.display = "";
	}).catch(function (e) { qw("can't check for a new version: " + e); });
}
/** gets every file again before the page reloads, else the browser can still use the old ones */
function ffGetVersion() {
	if (ffVersion.busy) { return; }
	ffVersion.busy = true;
	var files = [location.href, "appconfig.json", "hints.html"].map(function (file) { return new URL(file, location.href).href; });
	//the images and sounds that the page has used. The scripts have the version in their link, so the new ones are other files
	performance.getEntriesByType("resource").forEach(function (entry) {
		if (entry.name.indexOf(location.origin + "/") == 0 && !/[?&]v=\d+/.test(entry.name) && files.indexOf(entry.name) == -1) { files.push(entry.name); }
	});
	Promise.all(files.map(function (file) { return fetch(file, { cache: "reload" }); })).then(function (answers) {
		if (answers.some(function (answer) { return !answer.ok; })) { throw new Error("a file is missing"); }
		location.reload();
	}).catch(function (e) {
		qw("can't get the new version: " + e);
		ffVersion.busy = false;
		ffVersion.text.textContent = "That didn't work, try again later.";
	});
}

function start() {
	A1lib.identifyApp("appconfig.json");
	if (arglist().test) { test(); }
	else { trackmode(); }
}

function trackmode() {
	var hist = [];
	var suggestEnabled = true;
	var currenttab = 0;

	var hints = [];

	var hintprobs = null;

	var fishinfo = [];
	var fishknown = [];

	var targetfish = -1;
	var targetlocation = -1;
	var viewFish = -1;//species whose finished combo is shown on the panel (clicked in the overview)
	var lastSuggest = null;
	var rejectedCatches = [];//catches that were not used because they contradict the earlier ones

	var autoread = true;
	var lastfind = 0;
	var reader = new FFLastReader();
	var lastSeen = {};//keys of the catches in the previous screen read
	var ignored = {};//keys of catches that belong to a game before the last reset
	//the weight is part of the key, so the same catch in a new game is not mistaken for an old one
	var catchKey = function (f) {
		return [f.location, f.fishtype, f.score, f.hook, f.dist, f.bait, f.weight].join(",");
	}
	//returns the readable catches in the visible list, oldest first, or null if the list is not visible
	var readCatches = function (img) {
		var rows = reader.readRows(img);
		return rows && rows.map(function (row) { return convertReadOutput(row); }).filter(function (f) { return f; });
	}
	//called without img to read the live game, or with a pasted screenshot
	var tryRead = function (img) {
		if (!autoread) { return; }
		var live = !img;
		if (live) { img = A1lib.captureHoldFullRs(); }
		var fish = readCatches(img);
		if (!fish || !fish.length) {
			if (live && lastfind + 1000 * 5 > Date.now()) { lastSeen = {}; return; }
			lastfind = Date.now();
			reader.find(img);
			if (!reader.pos) { qw("failed to find interface"); return; }
			fish = readCatches(img);
			if (!fish || !fish.length) { lastSeen = {}; qw("failed to read fish from interface"); return; }
		}
		if (live) {
			var keys = reader.visible.map(function (row) {
				var f = convertReadOutput(row);
				return f ? catchKey(f) : "";
			});
			if (ffBigFish.active) { ffBigFishCatches(keys); }
			ffIdleCatches(keys);
		}
		if (live) {
			//only use rows that read the same twice in a row, so a half drawn or covered row is not used
			var seen = {};
			fish = fish.filter(function (f) {
				var key = catchKey(f);
				seen[key] = true;
				return lastSeen[key] && !ignored[key];
			});
			lastSeen = seen;
		}
		addCatches(fish);
	}
	//adds the catches that are not known yet, list is oldest first
	var addCatches = function (list) {
		var added = false;
		list.forEach(function (f) { if (pushcatch(f, true)) { added = true; } });
		if (!added) { return; }
		//the last entry of hist is used as the current location, so keep the newest visible catch there
		//even when an older row became readable later
		for (var a = list.length - 1; a >= 0; a--) {
			var index = hist.findIndex(function (h) { return fishEquals(h, list[a]); });
			if (index != -1) { hist.push(hist.splice(index, 1)[0]); break; }
		}
		suggestTackle();
		drawall();
	}
	var chatTackle = [];//exact tackle from the chat without a fish: {exact: [hook, dist, bait], location}
	/** the fish that this tackle can be for. None when that fish is done already, or when the report was wrong */
	var chatTackleFish = function (r) {
		return fishtypes.map(function (f, a) { return a; }).filter(function (a) {
			var known = fishknown[a];
			if (known.fished || (r.location != null && known.location != -1 && !known.fromchat && known.location != r.location)) { return false; }
			return fishinfo[a].some(function (c) { return c.join() == r.exact.join(); });
		});
	}
	//players can be wrong, so the chat never replaces what comes from a catch, the Ratings window or the Hints tab
	var addChatReports = function (reports) {
		var changed = false;
		var items = function (type, option) { return { hook: hookhints, dist: disthints, bait: baithints }[type][option].opts; };
		reports.forEach(function (r) {
			if (r.fishtype == null) {
				var same = chatTackle.filter(function (c) { return c.exact.join() == r.exact.join(); })[0];
				if (same && (r.location == null || same.location == r.location)) { return; }
				if (same) { same.location = r.location; }
				else { chatTackle.push(r); }
				changed = true;
				return;
			}
			var known = fishknown[r.fishtype];
			if (r.location != null && known.location != r.location && (known.location == -1 || known.fromchat)) {
				known.location = r.location;
				known.fromchat = true;
				changed = true;
			}
			//tackle clues only change the probabilities, they never rule anything out
			var hint = hints[r.fishtype];
			["hook", "dist", "bait"].forEach(function (type) {
				if (r[type] == null || hint[type] == r[type] || (hint[type] != 0 && !hint.fromchat[type])) { return; }
				//"far" doesn't say more than the 5 that is already there
				if (hint[type] != 0 && items(type, hint[type]).every(function (i) { return items(type, r[type]).indexOf(i) != -1; })) { return; }
				hint[type] = r[type];
				hint.fromchat[type] = true;
				changed = true;
			});
		});
		if (changed) {
			calcHintProbs();
			suggestTackle();
			drawall();
		}
	}
	//the clue in the Fisherman window is always right, so it replaces what was there. It is used only once, so that it can still be changed in the Hints tab
	var fisherman = { last: "", used: "" };
	var readFisherman = function (img, once) {
		var text = ffReadFisherman(img);
		//a text that was only partly understood has to be read the same twice
		var stable = once || text == fisherman.last;
		fisherman.last = text;
		if (!text || text == fisherman.used) { return; }
		var r = ffParseFisherman(text);
		var type = r && ["hook", "dist", "bait"].filter(function (t) { return t in r; })[0];
		if (!type && !stable) { return; }
		fisherman.used = text;
		qw("Fisherman: " + text, r);
		if (!r) { return; }
		fishknown[r.fishtype].location = r.location;
		fishknown[r.fishtype].fromchat = false;
		if (type) {
			hints[r.fishtype][type] = r[type];
			hints[r.fishtype].fromchat[type] = false;
		}
		calcHintProbs();
		suggestTackle();
		drawall();
	}
	var rewardShop = { last: "", changed: false };
	var readRewardShop = function (img, once) {
		var shop = ffReadRewardShop(img), text = JSON.stringify(shop);
		//the same twice, so a half drawn window is not used
		if (shop && (once || text == rewardShop.last) && ffUseRewardShop(shop)) { rewardShop.changed = true; qw("Reward shop: " + text); }
		rewardShop.last = text;
		if (!rewardShop.changed) { return; }
		//wait while the player is typing in the tab
		if (currenttab == 3 && document.hasFocus() && document.activeElement && document.activeElement.type == "number") { return; }
		rewardShop.changed = false;
		if (currenttab == 3) { ffDrawRewards(els.possibles); }
	}
	//the catch list of the previous game can stay on screen after a reset, make sure it isn't read again
	var ignoreOldCatches = function () {
		var old = hist.concat(rejectedCatches);
		if (window.alt1) {
			try {
				var img = A1lib.captureHoldFullRs();
				var visible = readCatches(img);
				if (!visible && reader.find(img)) { visible = readCatches(img); }
				old = old.concat(visible || []);
			} catch (e) { qw("could not read the catch list during reset: " + e); }
		}
		old.forEach(function (f) { ignored[catchKey(f)] = true; });
		lastSeen = {};
	}
	var suppressOverlay = false;
	var drawOverlay = function () {
		if (suppressOverlay) { return; }
		if (!lastSuggest || targetlocation == -1) { return; }
		drawTackleOverlay(lastSuggest.hook, lastSuggest.dist, lastSuggest.bait, targetlocation, lastSuggest.move);
	}
	if (window.alt1) {
		setInterval(tryRead, 400);
		setInterval(function () { ffUpdateCounters(A1lib.captureHoldFullRs()); }, 1500);
		setInterval(function () { addChatReports(ffPollChat()); }, 1000);
		setInterval(ffPollBigFish, 300);
		setInterval(function () { readFisherman(A1lib.captureHoldFullRs()); }, 700);
		var skipshop = false;
		setInterval(function () {
			//look for the shop every 2 seconds, and every second while it is open
			skipshop = !skipshop && !rewardShop.changed && (!rewardShop.last || rewardShop.last == "null");
			if (!skipshop) { readRewardShop(A1lib.captureHoldFullRs()); }
		}, 1000);
	}

	var clickFishCombo = function (fishtype) {
		var k = fishknown[fishtype];
		if (k.hook == -1 || k.dist == -1 || k.bait == -1) { return; }
		viewFish = fishtype;
		if (window.alt1) { drawTackleOverlay(k.hook, k.dist, k.bait, k.location, false); }
		else { showMessagePanel("Tackle for " + fishtypes[fishtype], ["Hook: " + hooks[k.hook].n, "Weights: " + dists[k.dist].n, "Bait: " + baits[k.bait].n, "Habitat: " + (locations[k.location] || "unknown")]); }
		drawall();
	}

	var drawknown = function () {
		var order = getFishOrder();
		var table;
		var el = elfrag(
			table = eldiv("nistable solutiontable:table", [eldiv(":tr", [
				eldiv(":th", ["Species"]),
				eldiv(":th", ["Habitat"]),
				eldiv(":th", ["Hook"]),
				eldiv(":th", ["Weights"]),
				eldiv(":th", ["Bait"]),
			])]),
			eldiv({ style: "display:flex;" }, [
				//eldiv("menubutton nisbutton2", { onclick: toggleSuggest.b() }, [suggestEnabled ? "Disable guide" : "Enable guide"]),
				eldiv("menubutton nisbutton2", { onclick: clickReadLocations.b(), title: "Reads the fish locations. Open the Ratings window in game first, then press this" }, ["Read Ratings window"]),
				eldiv("menubutton nisbutton2", { onclick: clickReset, title: "Start over for a new game" }, ["Reset"])
			])
		);
		for (var a in order) {
			var known = fishknown[order[a]];

			// white: still searching = at least one of hook / weights / bait is not confirmed yet
			// red:   all three are confirmed (the combo is found) but the fish was not caught at 100% yet
			// green: the fish has been caught at 100%
			var comboKnown = known.hook != -1 && known.dist != -1 && known.bait != -1;
			var allDone = fishknown.length == fishtypes.length && fishknown.every(function (f) { return f.fished; });
			var canView = allDone && comboKnown;
			var speciesclass = (known.fished ? "fishdone" : (comboKnown ? "fishfound" : "")) + (canView ? " fishclick" : "");
			var outline = "";
			if (viewFish == order[a]) { outline = "outline:2px solid #7fd35a;"; }
			else if (suggestEnabled && order[a] == targetfish && !allDone) { outline = "outline:2px solid #f1ae41;"; }

			var row = eldiv(":tr", { style: outline }, [
				eldiv(speciesclass + ":td", canView ? { onclick: clickFishCombo.b(order[a]), title: "Click to show the combination on the tackle panel" } : {}, [fishtypes[order[a]]]),
				eldiv((known.fromchat ? "unsuretackle" : "") + ":td", { title: known.fromchat ? "Reported in chat" : "" }, [known.location == -1 ? "-" : locations[known.location]])
			]);

			var typenames = ["hook", "dist", "bait"];
			var tackleprops = [hooks, dists, baits];
			for (var type = 0; type < 3; type++) {
				var str = "-";
				var sure = true;
				var title = "";
				if (known[typenames[type]] != -1) {
					str = tackleprops[type][known[typenames[type]]].n;
					title = "Confirmed";
				}
				else {
					var p1 = -1;
					var p2 = -1;
					var probs = hintprobs[order[a]][type];
					//var info=fishinfo[order[a]];
					for (var b = 0; b < probs.length; b++) {
						//TODO implement this or remove
						//var relprob = 0;
						//for (var c in info) { if (info[c][type] == b) { relprob++; } }
						//relprob *= probs.length / info.length;
						//qw(fishtypes[order[a]] + "." + typenames[type] + "=" + tackleprops[type][b].n, relprob);

						if (probs[b] < 0.1) { continue; }
						if (p1 == -1 || probs[b] > probs[p1]) { p2 = p1; p1 = b; }
						else if (p2 == -1 || probs[b] > probs[p2]) { p2 = b; }
					}
					var sum = 0;
					if (p1 != -1) { sum += probs[p1]; }
					if (p2 != -1) { sum += probs[p2]; }

					if (sum > 0.85) {
						title = "From hints";// (" + Math.round(probs[p1] * 100) + (p2 != -1 ? "/" + Math.round(probs[p2] * 100) : "") + ")";
						str = tackleprops[type][p1].n;
						if (p2 != -1) { str += "/" + tackleprops[type][p2].n; }
						sure = false;
					}
				}
				row.appendChild(eldiv((sure ? "" : "unsuretackle") + ":td", { title: title }, [str]));
			}

			table.appendChild(row);
		}
		elput(els.possibles, el);
	}
	var printProbs = function (type) {
		qw("== probability " + ["hooks", "dists", "baits"][type] + " ==");
		for (var fish in hintprobs) {
			var str = "";
			var sum = 0;
			for (var tackle in hintprobs[fish][type]) {
				var p = hintprobs[fish][type][tackle];
				sum += p
				str += p.toFixed(2) + " ";
			}
			qw(fish + ": " + sum.toFixed(2) + " - " + str);
		}
	}

	var calcHintProbs = function () {
		hintprobs = [];
		for (var a in fishtypes) {
			hintprobs[a] = [
				hooks.map(function () { return 0; }),
				dists.map(function () { return 0; }),
				baits.map(function () { return 0; })
			];
		}

		var tackles = [hooks, dists, baits];
		var tacklehints = [hookhints, disthints, baithints];
		var tacklenames = ["hook", "dist", "bait"];//TODO maybe change hints to array index instead of object

		//distrubute probability across tackle options within the same fish
		for (var type = 0; type < 3; type++) {
			for (var fish in hints) {
				var hintopts = tacklehints[type][hints[fish][tacklenames[type]]].opts;
				if (hintopts) {
					var nhintopts = hintopts.length;
					var nprops = hintprobs[fish][type].length;
					for (var a = 0; a < nprops; a++) {
						if (hintopts.indexOf(a) == -1) { hintprobs[fish][type][a] = 0.1 / (nprops - nhintopts); }
						else { hintprobs[fish][type][a] = 0.9 / nhintopts; }
					}
				}
			}
		}

		for (var type = 0; type < 3; type++) {
			//normalize probabilities across different fish types
			for (var tackle in tackles[type]) {
				var sum = 0;
				var empties = 0;
				for (var fish in hintprobs) {
					var prob = hintprobs[fish][type][tackle];
					if (prob == 0) { empties++; }
					else { sum += prob; }
				}
				for (var fish in hintprobs) {
					if (sum > 1) { hintprobs[fish][type][tackle] /= sum; }
					else if (hintprobs[fish][type][tackle] == 0) { hintprobs[fish][type][tackle] = (1 - sum) / empties; }
				}
			}
			//normalize per fish again
			for (var fish in hintprobs) {
				var sum = 0;
				for (var tackle in tackles[type]) {
					sum += hintprobs[fish][type][tackle];
				}
				for (var tackle in tackles[type]) {
					hintprobs[fish][type][tackle] /= sum;
				}
			}
		}
	}

	var getFishOrder = function () {
		var order = [0, 1, 2, 3, 4, 5];
		//unknown locations last
		var place = function (a) { return fishknown[a].location == -1 ? locations.length : fishknown[a].location; };
		order.sort(function (a, b) { return place(a) - place(b) || a - b; });
		return order;
	}

	var scrolltimer = 0;
	var drawAllFish = function () {
		var el = elfrag();
		var order = getFishOrder();
		var scrollel = null;
		for (var a in order) {
			var loc = fishknown[order[a]].location;
			var sub = drawFancyFishPossibles(order[a]);
			el.appendChild(sub);
			if (!scrollel && loc == targetlocation) { scrollel = sub; }
		}
		elput(els.possibles, el);
		if (scrollel && suggestEnabled) {
			var begin = els.possibleswrapper.scrollTop;
			var target = (scrollel.offsetTop - 5) - begin;
			var framenr = 0;
			var frames = 25;
			if (scrolltimer) { clearInterval(scrolltimer); }
			scrolltimer = setInterval(function () {
				framenr++;
				var part = (1 - Math.cos(Math.PI * framenr / frames)) / 2;
				if (framenr >= frames) { part = 1; clearInterval(scrolltimer); scrolltimer = 0; }
				els.possibleswrapper.scrollTop = begin + part * target;
			}, 20);
		}
	}

	var getPossibles = function (info) {
		var phooks = hooks.map(function () { return 0; });
		var pdists = dists.map(function () { return 0; });
		var pbaits = baits.map(function () { return 0; });
		for (var a in info) {
			phooks[info[a][0]]++;
			pdists[info[a][1]]++;
			pbaits[info[a][2]]++;
		}
		return { hooks: phooks, dists: pdists, baits: pbaits };
	}

	var drawFishPossibles = function (fishtype) {
		var p = getPossibles(fishinfo[fishtype]);
		var el = eldiv("nistable:table", { style: (fishtype == targetfish ? "outline:2px solid #f1ae41;" : "") });
		el.appendChild(eldiv(":tr", [
			eldiv(":th", { colspan: 8 }, [
				fishtypes[fishtype] + " - " + (fishknown[fishtype].location == -1 ? "unknown" : locations[fishknown[fishtype].location]),
				eldiv({ style: "float:right;" }, [fishinfo[fishtype].length + " / " + nhooks * ndists * nbaits])
			])
		]));
		var sub = eldiv(":tr");
		for (var a in p.hooks) { sub.appendChild(eldiv((p.hooks[a] ? "" : "notpossible") + ":td", [hooks[a].n])); }
		el.appendChild(sub);
		var sub = eldiv(":tr");
		for (var a in p.dists) { sub.appendChild(eldiv((p.dists[a] ? "" : "notpossible") + ":td", [dists[a].n])); }
		el.appendChild(sub);
		var sub = eldiv(":tr");
		for (var a in p.baits) { sub.appendChild(eldiv((p.baits[a] ? "" : "notpossible") + ":td", [baits[a].n])); }
		el.appendChild(sub);

		return el;
	}

	var drawFancyFishPossibles = function (fishtype) {
		var p = getPossibles(fishinfo[fishtype]);
		var cell = function (typeindex, valueindex) {
			var name = [hooks, dists, baits][typeindex][valueindex].n;
			var possible = !!p[["hooks", "dists", "baits"][typeindex]][valueindex];
			var prob = hintprobs[fishtype][typeindex][valueindex];
			var relprob = prob * hintprobs[fishtype][typeindex].length;
			var props = { style: "" };
			if (possible && relprob > 2) {
				props.style += "outline: 1px solid rgba(255,255,255,0.5)";
			}
			if (possible && relprob < 0.5) {
				props.style += "opacity: 0.5";
			}
			return eldiv((possible ? "" : "notpossible") + ":td", props, [name]);
		}
		var header = eldiv(":th", { colspan: 9 }, [
			fishtypes[fishtype] + " - " + (fishknown[fishtype].location == -1 ? "unknown" : locations[fishknown[fishtype].location]),
			eldiv({ style: "float:right;" }, [fishinfo[fishtype].length + " / " + nhooks * ndists * nbaits])
		]);
		var el = eldiv((suggestEnabled && fishtype == targetfish ? "targetfish " : "") + "nistable fishopttable:table", [
			eldiv(":tr", [header]),
			eldiv(":tr", [cell(0, 0), cell(0, 1), eldiv("notpossible:td", { rowspan: 3 }), cell(1, 0), cell(1, 1), eldiv("notpossible:td", { rowspan: 3 }), cell(2, 0), cell(2, 1), cell(2, 2)]),
			eldiv(":tr", [cell(0, 2), cell(0, 3), cell(1, 2), cell(1, 3), cell(2, 7), eldiv("notpossible:td"), cell(2, 3)]),
			eldiv(":tr", [cell(0, 4), cell(0, 5), cell(1, 4), cell(1, 5), cell(2, 6), cell(2, 5), cell(2, 4)])
		]);

		return el;
	}

	//returns true if the catch was new and has been used. quiet skips the new suggestion and redraw
	var pushcatch = function (catchobj, quiet) {
		for (var a in hist) { if (fishEquals(catchobj, hist[a])) { return false; } }

		//all the combos that would give the observed percentage
		var remaining = fishinfo[catchobj.fishtype].filter(function (a) {
			return catchobj.score == fishScore(catchobj, a[0], a[1], a[2]);
		});
		if (remaining.length == 0) {
			//no combo fits: this catch or an earlier one was misread. The same row is read again on every poll, so only report it once
			if (rejectedCatches.some(function (r) { return fishEquals(catchobj, r); })) { return false; }
			rejectedCatches.push(catchobj);
			qw("catch contradicts earlier catches, ignored", catchobj);
			showMessagePanel("Catch ignored", [
				"The last catch (" + fishtypes[catchobj.fishtype] + ", " + percentages[catchobj.score] + "%) does not match the earlier catches, so it was not used.",
				"If this keeps happening an earlier catch was probably misread. Press Reset to start over."
			]);
			return false;
		}

		hist.push(catchobj);
		fishknown[catchobj.fishtype].location = catchobj.location;
		fishknown[catchobj.fishtype].fromchat = false;
		if (catchobj.score == percentages.indexOf("100")) {
			fishknown[catchobj.fishtype].fished = true;
		}

		fishinfo[catchobj.fishtype] = remaining;
		//remove combos from other fish at the same habitat that have a higher score
		for (var a in fishknown) {
			if (a == catchobj.fishtype) { continue; }
			if (fishknown[a].location != catchobj.location || fishknown[a].fromchat) { continue; }
			var left = fishinfo[a].filter(function (a) {
				return catchobj.score >= fishScore(catchobj, a[0], a[1], a[2]);
			});
			if (left.length) { fishinfo[a] = left; }//never rule out every combo
		}

		//draw new catch row
		var el = eldiv(":tr", [
			eldiv(":td", [locations[catchobj.location]]),
			eldiv(":td", [fishtypes[catchobj.fishtype]]),
			eldiv(":td", [percentages[catchobj.score] + "%"]),
			eldiv(":td", [hooks[catchobj.hook].n]),
			eldiv(":td", [dists[catchobj.dist].n]),
			eldiv(":td", [baits[catchobj.bait].n]),
		]);
		els.hist.insertBefore(el, els.hist.children[1]);

		findCombos();
		if (!quiet) {
			suggestTackle();
			drawall();
		}
		return true;
	}

	/** every hook, weight and bait belongs to only one fish. Once it is known for a fish it is removed from the others, which can make theirs known too */
	var findCombos = function () {
		var changed = true;
		while (changed) {
			changed = false;
			for (var a = 0; a < fishtypes.length; a++) { if (findFishCombo(a)) { changed = true; } }
		}
	}

	var findFishCombo = function (fishtype) {
		var known = fishknown[fishtype], changed = false;
		var hook = -1, nhook = 0;
		var dist = -1, ndist = 0;
		var bait = -1, nbait = 0;

		for (var a in fishinfo[fishtype]) {
			var opts = fishinfo[fishtype][a];
			if (opts[0] != hook) { hook = opts[0]; nhook++; }
			if (opts[1] != dist) { dist = opts[1]; ndist++; }
			if (opts[2] != bait) { bait = opts[2]; nbait++; }
		}

		if (known.hook == -1 && nhook == 1) { known.hook = hook; removeCombos(0, hook, fishtype); changed = true; }
		if (known.dist == -1 && ndist == 1) { known.dist = dist; removeCombos(1, dist, fishtype); changed = true; }
		if (known.bait == -1 && nbait == 1) { known.bait = bait; removeCombos(2, bait, fishtype); changed = true; }
		return changed;
	}

	var suggestTackle = function () {
		if (!suggestEnabled) { return; }
		var el = elfrag();
		//find out what fish to target
		//if there is no last fish or if the last fish is complete find a new target fish
		var fishtype = (hist.length != 0 ? hist[hist.length - 1].fishtype : -1);
		if (fishtype == -1 || (fishknown[fishtype].fished)) {
			var incompletes = [];
			//tackle can be known from the other fish, but the fish still has to be caught with it
			for (var a in fishtypes) {
				if (!fishknown[a].fished) { incompletes.push(+a); }
			}

			if (incompletes.length == 0) {
				elput(els.suggested, eldiv(["All fish have been found, total moves: " + hist.length]));
				targetfish = -1;
				qw("Done. total moves: " + hist.length);
				lastSuggest = null;
				viewFish = -1;
				clearTackleOverlay();
				return;
			}
			else {
				//always go round in the order Docks, Lake, River, Beach, starting at Docks and skipping places with nothing left to find
				var here = (hist.length != 0 ? hist[hist.length - 1].location : 0);
				var unknown = incompletes.filter(function (f) { return fishknown[f].location == -1; });
				targetfish = -1;
				for (var a = 0; a < locations.length && targetfish == -1; a++) {
					var loc = (here + a) % locations.length;
					var fishhere = incompletes.filter(function (f) { return fishknown[f].location == loc; });
					//every place has at least one fish, so if none is known here it has to be one of the unknown ones
					if (!fishhere.length && !fishknown.some(function (f) { return f.location == loc; })) { fishhere = unknown; }
					if (fishhere.length) { targetfish = fishhere[0]; targetlocation = loc; }
				}
				//the fish that are left can be anywhere
				if (targetfish == -1) {
					targetfish = unknown[0];
					targetlocation = (hist.length != 0 ? (here + 1) % locations.length : 0);
				}
			}
		}
		else {
			targetfish = fishtype;
			targetlocation = hist[hist.length - 1].location;
		}

		var info = fishinfo[targetfish];
		var probs = hintprobs[targetfish];
		var d = 0;

		//get the relative probabilty of all tackles
		var hookscores = hooks.map(function () { return 0; });
		var distscores = dists.map(function () { return 0; });
		var baitscores = baits.map(function () { return 0; });
		for (var a in info) {
			hookscores[info[a][0]]++;
			distscores[info[a][1]]++;
			baitscores[info[a][2]]++;
		}

		//qw("Hook amounts", hookscores);
		//qw("Dist amounts", distscores);
		//qw("Bait amounts", baitscores);

		//conflicting hints can give every remaining combo a probability of 0, ignore the hints in that case
		var useprobs = info.some(function (a) { return probs[0][a[0]] * probs[1][a[1]] * probs[2][a[2]] > 0; });
		var weights = info.map(function (a) { return useprobs ? probs[0][a[0]] * probs[1][a[1]] * probs[2][a[2]] : 1; });
		chatTackle.forEach(function (r) {
			var fish = chatTackleFish(r), here = fish.indexOf(targetfish) != -1;
			if (!fish.length) { return; }
			var rest = 0, index = -1;
			info.forEach(function (a, i) {
				var same = a.filter(function (item, type) { return item == r.exact[type]; }).length;
				if (same == 3 && here) { index = i; return; }
				//tackle belongs to only one fish, so a combo with only a part of it is unlikely
				if (same) { weights[i] *= 0.1; }
				rest += weights[i];
			});
			var chance = 0.9 / fish.length;
			if (index != -1) { weights[index] = Math.max(weights[index], rest * chance / (1 - chance)); }
		});
		//repeating a combo at the same habitat gives the same catch again and no new information
		var alreadyTried = function (hook, dist, bait) {
			return info.length > 1 && hist.some(function (h) {
				return h.location == targetlocation && h.hook == hook && h.dist == dist && h.bait == bait;
			});
		};

		//only use tackle that is still possible for this fish, and pick the combo that leaves the fewest possibilities on average
		var options = info.filter(function (a) { return !alreadyTried(a[0], a[1], a[2]); });
		if (!options.length) { options = info; }
		var best = Infinity;
		var bestscores = null;
		var combo = options[0];
		options.forEach(function (option) {
			var scores = percentages.map(function () { return 0; });
			info.forEach(function (a, i) {
				scores[fastFishScore(option[0], option[1], option[2], a[0], a[1], a[2])] += weights[i];
			});
			//a catch at 100% leaves nothing to find out, so that score does not count
			var score = scores.slice(0, -1).reduce(function (sum, n) { return sum + n * n; }, 0);
			if (score < best) {
				best = score;
				bestscores = scores;
				combo = option;
			}
		});
		qw("amounts", bestscores.map(function (a) { return +a.toFixed(3); }));
		qw("suggested combo", combo);

		// the player is at the location of the last catch; if the target is somewhere else it is time to move
		var curlocation = (hist.length != 0 ? hist[hist.length - 1].location : -1);
		var needsMove = (curlocation != -1 && curlocation != targetlocation);
		el.appendChild(eldiv("suggestlead", ["Use:"]));
		el.appendChild(eldiv("suggestentry" + (needsMove ? " suggestmove" : ""), [eldiv("suggesthead", ["Location: "]), eldiv("suggestvalue", [(needsMove ? "MOVE TO " : "") + locations[targetlocation]])]));
		el.appendChild(eldiv("suggestentry", [eldiv("suggesthead", ["Hook: "]), eldiv("suggestvalue", [hooks[combo[0]].n])]));
		el.appendChild(eldiv("suggestentry", [eldiv("suggesthead", ["Weights: "]), eldiv("suggestvalue", [dists[combo[1]].n])]));
		el.appendChild(eldiv("suggestentry", [eldiv("suggesthead", ["Bait: "]), eldiv("suggestvalue", [baits[combo[2]].n])]));

		elput(els.suggested, el);
		lastSuggest = { hook: combo[0], dist: combo[1], bait: combo[2], location: targetlocation, move: needsMove };
		drawOverlay();
		return lastSuggest;
	}

	var removeCombos = function (tackleindex, tacklevalue, fishtype) {
		for (var a in fishinfo) {
			if (a == fishtype) { continue; }
			var left = fishinfo[a].filter(function (a) { return a[tackleindex] != tacklevalue });
			if (left.length) { fishinfo[a] = left; }//never rule out every combo
		}
	}

	var clickPushcatch = function () {
		pushcatch(new FishCatch({
			location: els.location.value,
			fishtype: els.fishtype.value,
			score: els.score.value,
			hook: els.hook.value,
			dist: els.dist.value,
			bait: els.bait.value
		}));
	}

	var drawHints = function () {
		var change = function () {
			for (var a in fishtypes) {
				var loc = locationhints[els[a].loc.value].opt;
				if (loc != -1 && loc != fishknown[a].location) { fishknown[a].location = loc; fishknown[a].fromchat = false; }
				["hook", "dist", "bait"].forEach(function (type) {
					if (hints[a][type] != els[a][type].value) { hints[a].fromchat[type] = false; }
					hints[a][type] = +els[a][type].value;
				});
			}
			calcHintProbs();
			suggestTackle();
		}

		var table;
		var el = elfrag(
			table = eldiv("nistable solutiontable:table", { style: "" }, [eldiv(":tr", [
				eldiv(":th", [""]),
				eldiv(":th", ["Location"]),
				eldiv(":th", ["Hook"]),
				eldiv(":th", ["Weights"]),
				eldiv(":th", ["Bait"])
			])]),
			eldiv("fitbuttons", { style: "display:flex" }, [
				eldiv("menubutton nisbutton2", { onclick: clickReadLocations.b(), title: "Reads the fish locations. Open the Ratings window in game first, then press this" }, ["Read Ratings window"]),
				eldiv("menubutton nisbutton2", { onclick: openHints }, ["How do I get hints?"]),
				eldiv("menubutton nisbutton2", { onclick: toggleChat, title: "Use what players report in the chat, like 'trout lake', 'bass far' or 'wood 2 locust'" }, ["Read chat: " + (ffChat.on ? "on" : "off")]),
			]),
			eldiv("fitbuttons", { style: "display:flex" }, [
				eldiv("menubutton nisbutton2", { onclick: toggleBigFish, title: "Warns you not to cast when you have hooked a big fish" }, ["Big fish alert: " + ["off", "no sound", "with sound"][ffBigFish.mode]]),
				eldiv("menubutton nisbutton2", { onclick: toggleIdle, title: "Warns you to cast again when nothing is caught after a big fish or an assist" }, ["Idle alert: " + ["off", "no sound", "with sound"][ffIdle.mode]]),
				eldiv("menubutton nisbutton2", { onclick: function () { ffBigFishStart(true); }, title: "Shows the big fish alert for 5 seconds. Open the tackle panel in game to see it on the Cast button" }, ["Test"]),
			])
		);
		var attr = { style: "width:100%", onchange: change };
		for (var a in fishtypes) {
			els[a] = {};
			table.appendChild(eldiv(":tr", [
				eldiv(":td", [fishtypes[a]]),
				eldiv(":td", [els[a].loc = eldiv(":select", attr, tackleselect(locationhints, +fishknown[a].location + 1))]),
				eldiv(":td", [els[a].hook = eldiv(":select", attr, tackleselect(hookhints, hints[a].hook))]),
				eldiv(":td", [els[a].dist = eldiv(":select", attr, tackleselect(disthints, hints[a].dist))]),
				eldiv(":td", [els[a].bait = eldiv(":select", attr, tackleselect(baithints, hints[a].bait))])
			]));
		}
		var open = chatTackle.filter(function (r) { return chatTackleFish(r).length; });
		if (open.length) {
			table.parentNode.insertBefore(eldiv("chattackle", { title: "Reported in chat without a fish. It is tried for the fish that it can be for" }, ["From chat, fish unknown: " + open.map(function (r) {
				return hooks[r.exact[0]].n + " " + dists[r.exact[1]].n + " " + baits[r.exact[2]].n;
			}).join(", ")]), table.nextSibling);
		}
		elput(els.possibles, el);
	}

	var clickReadLocations = function (img, ignoreRrror) {
		if (!img && !window.alt1) {
			showMessagePanel("Read Ratings window", [
				"Paste a screenshot with the discovered species interface to set the locations of the fish.",
				"You can press ctrl-V anywhere with the app selected to paste the screenshot."
			]);
			return;
		}
		var r = new FFDiscoveredReader();
		if (!img) { img = A1lib.captureHoldFullRs(); }
		if (!r.find(img)) {
			if (!ignoreRrror) {
				showMessagePanel("Could not find the Ratings window", [
					"This button reads the fish locations from the Discovered Ratings window. Open it with the 'Ratings' button in-game, make sure nothing covers it, then press the button again.",
					ffChat.on ? "You don't need this button for the chat. New messages like 'trout lake' are read automatically." : "Reading the chat is turned off. You can turn it on in the Hints tab."
				]);
			}
			//when the game draws its interface in another size, say that instead. Not when the message was closed or replaced already
			var panel = document.getElementById("msgpanel");
			try {
				ffFindScale(img.toData(), FFDiscoveredReader.img, function (pct) {
					if (!pct || (!ignoreRrror && document.getElementById("msgpanel") != panel)) { return; }
					qw("the Ratings window is drawn at " + pct + "%");
					showMessagePanel("The game interface is scaled", ffScaleHelp(pct));
				});
			} catch (e) { qw("could not look for a scaled interface: " + e); }
			return;
		}
		var result = r.read(img);
		var failed = [];
		for (var a in result) {
			var nameparts = result[a].name.split(" ");
			var fishtype = fishtypes.indexOf(startcaps(nameparts[nameparts.length - 1]));
			var location = locations.indexOf(result[a].location);
			if (fishtype != -1 && location != -1) { fishknown[fishtype].location = location; fishknown[fishtype].fromchat = false; }
			else { qw("failed to read fish location: " + result[a].name + " at " + result[a].location); failed.push(+a + 1); }
		}
		if (failed.length && !ignoreRrror) {
			showMessagePanel("Could not read every row", [
				"Row " + failed.join(", ") + " of the Discovered Ratings window could not be read. Make sure the window is not covered by anything and try again."
			]);
		}
		suggestTackle();
		drawall();
	}

	var toggleSuggest = function (state) {
		suggestEnabled = state == null ? !suggestEnabled : state;
		els.suggested.style.display = suggestEnabled ? "" : "none";
		suggestTackle();
		drawall();
	}

	var toggleChat = function () {
		ffChat.on = !ffChat.on;
		ffDropChatReaders();//start fresh, so messages from while it was off are skipped
		try { window.localStorage.setItem("ff_chat", ffChat.on ? "1" : "0"); } catch (e) { }
		drawall();
	}

	var toggleBigFish = function () {
		ffBigFish.mode = (ffBigFish.mode + 2) % 3;//sound, no sound, off
		if (!ffBigFish.mode) { ffBigFishStop(); }
		if (ffBigFish.mode == 2) { ffDropChatReaders(true); }//it was off, so messages that are there now are old
		try { window.localStorage.setItem("ff_bigfish", String(ffBigFish.mode)); } catch (e) { }
		drawall();
	}

	var toggleIdle = function () {
		if (!ffIdle.mode && !ffBigFish.mode) { ffDropChatReaders(true); }
		ffIdle.mode = (ffIdle.mode + 2) % 3;//sound, no sound, off
		if (!ffIdle.mode) { ffIdleStop(); }
		try { window.localStorage.setItem("ff_idle", String(ffIdle.mode)); } catch (e) { }
		drawall();
	}

	var clickReset = function () {
		ffBigFishStop();
		ffIdleStop();
		ffCountSet("bigcaught", 0);
		ffCountSet("assists", 0);
		ignoreOldCatches();
		reset();
		suppressOverlay = true;
		suggestTackle();
		suppressOverlay = false;
		clearTackleOverlay();
		drawall();
	}

	var setTab = function (tabnr) {
		currenttab = tabnr;
		for (var a in els.tabs) { toggleclass(els.tabs[a], "activetab", a == currenttab); }
		//only here and not in drawall, a catch must not redraw the tab while you type in it
		if (currenttab == 3) { ffDrawRewards(els.possibles); }
		drawall();
	}

	var els = { tabs: [] };
	var frag = eldiv("wrapper", [
		ffBigFish.el = eldiv("bigfishbar", { style: "display:none", onclick: function () { ffBigFishStop(); }, title: "Click to hide the alert" }, ["BIG FISH - don't cast! (click to hide)"]),
		ffIdle.el = eldiv("bigfishbar idlebar", { style: "display:none", onclick: function () { ffIdleStop(); }, title: "Click to hide the alert" }, ["Not fishing - cast again! (click to hide)"]),
		ffVersion.el = eldiv("versionbar", { style: "display:none" }, [
			ffVersion.text = eldiv("versiontext"),
			eldiv("menubutton nisbutton2", { onclick: function () { ffGetVersion(); }, title: "Loads the new version. The app starts over, so do this between two games" }, ["Update"])
		]),
		els.suggested = eldiv("suggestbar"),
		eldiv("nisseperator", { style: "position:unset;" }, [
			els.tabs[3] = eldiv("contenttab", { onclick: setTab.b(3) }, ["Rewards"]),
			els.tabs[2] = eldiv("contenttab", { onclick: setTab.b(2) }, ["Hints"]),
			els.tabs[1] = eldiv("contenttab", { onclick: setTab.b(1) }, ["Possibles"]),
			els.tabs[0] = eldiv("contenttab activetab", { onclick: setTab.b(0) }, ["Overview"])
		]),
		els.possibleswrapper = eldiv("possibleswrapper", [
			eldiv({ style: "height:18px" }),
			els.possibles = eldiv("possibles")
		]),
		els.counters = ffBuildCounters(),
		els.hist = eldiv("solutiontable nistable:table", { style: (arglist().hist ? "" : "display:none") }, [eldiv(":tr", [
			eldiv(":th", ["Location"]),
			eldiv(":th", ["Fishtype"]),
			eldiv(":th", ["Rate"]),
			eldiv(":th", ["Hook"]),
			eldiv(":th", ["Weights"]),
			eldiv(":th", ["Bait"]),
		])]),
		eldiv({ id: "testoutput", style: "max-height:300px; overflow-y:scroll;" })
	]);

	var drawall = function () {
		if (currenttab == 0) { drawknown(); }
		if (currenttab == 1) { drawAllFish(); }
		if (currenttab == 2) { drawHints(); }
	}

	var reset = function () {
		(ffChat.readers || []).forEach(function (r) { r.fresh = 0; });//don't read messages from before the reset again
		hist = [];
		hints = [];

		hintprobs = null;
		fishinfo = [];
		fishknown = [];
		targetfish = -1;
		targetlocation = -1;
		viewFish = -1;
		lastSuggest = null;
		rejectedCatches = [];
		fisherman.used = "";
		chatTackle = [];
		for (var a = 0; a < fishtypes.length; a++) {
			hints[a] = { hook: 0, dist: 0, bait: 0, fromchat: {} };
			fishinfo[a] = [];
			fishknown[a] = { hook: -1, dist: -1, bait: -1, location: -1, fromchat: false, fished: false };
			for (var b = 0; b < nhooks; b++) {
				for (var c = 0; c < ndists; c++) {
					for (var d = 0; d < nbaits; d++) {
						fishinfo[a].push([b, c, d]);
					}
				}
			}
		}

		calcHintProbs();
		qw("======== RESET =========");
	}

	A1lib.PasteInput.listen(function (image) {
		//image is an ImgRefCtx already
		clickReadLocations(image, true);
		tryRead(image);
		ffUpdateCounters(image);
		addChatReports(ffReadChatOnce(image));
		readFisherman(image, true);
		readRewardShop(image, true);
	});
	reset();
	toggleSuggest(true);
	elput(document.body, frag);
	ffCheckVersion();
	setInterval(ffCheckVersion, 60 * 60 * 1000);

	return {
		suggestTackle: suggestTackle, pushcatch: pushcatch, addChatReports: addChatReports,
		testsetlocations: function (solutions) { for (var a = 0; a < 6; a++) { fishknown[a].location = solutions[a].location; } suggestTackle(); },
		drawall: drawall,
		getSuggest: function () { return lastSuggest; }
	};
}

var tackleMenuReader = new FFMenuReader();
// The overlay is drawn with a short lifetime and renewed every second while the tackle panel is visible.
// That way it follows the panel, disappears when the panel is closed, comes back when it is opened again
// and can never get stuck or silently expire.
var tackleOverlay = { wanted: null, shownKey: "", misses: 0 };
var tackleOverlayTime = 4000;

function hideTackleOverlay() {
	if (!window.alt1) { return; }
	try { alt1.overLayClearGroup("tackleoverlay"); } catch (e) { }
	tackleOverlay.shownKey = "";
}
function clearTackleOverlay() {
	tackleOverlay.wanted = null;
	hideTackleOverlay();
}
function drawTackleOverlay(hook, dist, bait, location, move) {
	if (!window.alt1) { return; }
	tackleOverlay.wanted = [hook, dist, bait, location, !!move];
	refreshTackleOverlay(true);
}
function refreshTackleOverlay(force) {
	var t = tackleOverlay;
	if (!window.alt1 || !t.wanted || ffBigFish.active) { return; }
	var found = tackleMenuReader.find();
	var pos = tackleMenuReader.pos;
	if (found) { t.misses = 0; if (ffBigFish.mode) { ffFindCastButton(); } } else { t.misses++; }
	if (!pos) { if (force) { qw("Couldn't find tackle interface"); } return; }
	if (!found && !force && t.misses >= 3) { hideTackleOverlay(); return; }//panel closed
	if (!found && force) { qw("tackle panel not found, using last known position"); }
	var key = t.wanted.join(",") + "@" + pos.ox + "," + pos.oy;
	var clear = force || key != t.shownKey;
	try {
		paintTackleOverlay(pos, t.wanted, clear);
		t.shownKey = key;
	} catch (e) {
		console.error("tackle overlay failed", e, t.wanted);
		try { alt1.overLaySetGroup(""); } catch (e2) { }
	}
}
if (window.alt1) { setInterval(function () { refreshTackleOverlay(false); }, 1000); }

function paintTackleOverlay(pos, wanted, clear) {
	var hook = wanted[0], dist = wanted[1], bait = wanted[2], location = wanted[3], move = wanted[4];
	var ox = pos.ox, oy = pos.oy;

	var hookori = [ox - 19, oy + 98];
	var hookpos = [
		[40, 51], [80, 51],
		[0, 51], [80, 0],
		[0, 0], [40, 0],
	];

	// the top bait row is drawn 1px right of the bottom row in the new interface
	var baitori = [ox, oy];
	var baitpos = [
		[1, 0], [41, 0], [119, 0], [81, 0],
		[80, 38], [120, 38], [0, 38], [40, 38],
	];

	var distori = [ox + 165, oy + 96];
	var distoffsets = [0, 36, 75];
	var distcombos = [
		[1, 0, 0], [0, 1, 0], [0, 0, 1],
		[1, 0, 1], [0, 1, 1], [1, 1, 1]
	];

	var color = A1lib.mixColor(255, 255, 255);
	var time = tackleOverlayTime;

	if (clear) { alt1.overLayClearGroup("tackleoverlay"); }
	alt1.overLaySetGroup("tackleoverlay");
	alt1.overLayRect(color, pos.x, pos.y, pos.w, pos.h, time, 2);
	// location label: centered under the hooks. Orange "Move to ..." when it is time to go to another area
	var locname = locations[location] || "";
	var labeltext = move ? "Move to " + locname : locname;
	var labelcolor = move ? A1lib.mixColor(245, 177, 66) : A1lib.mixColor(230, 218, 195);
	var textw = move ? 150 : 103;
	var textori = { x: hookori[0] + 59 - Math.round(textw / 2), y: oy + 212, w: textw, h: 22 };
	var border = move ? A1lib.mixColor(245, 177, 66) : A1lib.mixColor(102, 90, 58);//panel brown
	alt1.overLayRect(border, textori.x, textori.y, textori.w, textori.h, time, move ? 3 : 2);
	alt1.overLayRect(A1lib.mixColor(46, 37, 26), textori.x + 2, textori.y + 2, textori.w - 4, textori.h - 4, time, Math.ceil(textori.h / 2));
	alt1.overLayText(labeltext, labelcolor, 16, textori.x + 6, textori.y - 2, time);
	alt1.overLayRect(color, hookori[0] + hookpos[hook][0], hookori[1] + hookpos[hook][1], 38, 45, time, 3);
	alt1.overLayRect(color, baitori[0] + baitpos[bait][0], baitori[1] + baitpos[bait][1], 32, 32, time, 3);
	if (distcombos[dist][0]) { alt1.overLayRect(color, distori[0], distori[1] + distoffsets[0], 30, 30, time, 3); }
	if (distcombos[dist][1]) { alt1.overLayRect(color, distori[0], distori[1] + distoffsets[1], 30, 30, time, 3); }
	if (distcombos[dist][2]) { alt1.overLayRect(color, distori[0], distori[1] + distoffsets[2], 30, 30, time, 3); }
	alt1.overLaySetGroup("");
}
function testOverlay() {
	if (!alt1.rsActive) { return; }
	for (var a = 0; a < 8; a++) { drawTackleOverlay(a % 6, a % 6, a % 8, a % 4); }
}

function FishCatch(base) {
	this.location = base.location;
	this.fishtype = base.fishtype;
	this.score = base.score;
	this.hook = base.hook;
	this.dist = base.dist;
	this.bait = base.bait;
}

function fishEquals(fish1, fish2) {
	if (fish1.location != fish2.location) { return false; }
	if (fish1.fishtype != fish2.fishtype) { return false; }
	if (fish1.score != fish2.score) { return false; }
	if (fish1.hook != fish2.hook) { return false; }
	if (fish1.dist != fish2.dist) { return false; }
	if (fish1.bait != fish2.bait) { return false; }
	return true;
}

function fishScore(fish, hook, dist, bait) {
	var score = 0;
	if (fish.hook == hook) { score += 2; }
	else if (hooks[fish.hook].rel.indexOf(hook) != -1) { score += 1; }
	if (fish.dist == dist) { score += 2; }
	else if (dists[fish.dist].rel.indexOf(dist) != -1) { score += 1; }
	if (fish.bait == bait) { score += 2; }
	else if (baits[fish.bait].rel.indexOf(bait) != -1) { score += 1; }
	return score;
}

function fastFishScore(hook1, dist1, bait1, hook2, dist2, bait2) {
	var score = 0;
	if (hook1 == hook2) { score += 2; }
	else if (hooks[hook1].rel.indexOf(hook2) != -1) { score += 1; }
	if (dist1 == dist2) { score += 2; }
	else if (dists[dist1].rel.indexOf(dist2) != -1) { score += 1; }
	if (bait1 == bait2) { score += 2; }
	else if (baits[bait1].rel.indexOf(bait2) != -1) { score += 1; }
	return score;
}

function convertReadOutput(obj) {
	if (!obj) { return null; }
	var fish = { hook: -1, dist: -1, bait: -1 };
	for (var a in hooks) { if (hooks[a].n == obj.hook) { fish.hook = +a; } }
	for (var a in dists) { if (dists[a].n == obj.dist) { fish.dist = +a; } }
	for (var a in baits) { if (baits[a].n == obj.bait) { fish.bait = +a; } }
	fish.location = locations.indexOf(obj.location);
	fish.fishtype = fishtypes.indexOf(obj.fishtype);
	fish.score = percentages.indexOf(obj.score);
	fish.weight = obj.weight;
	if (fish.hook == -1 || fish.dist == -1 || fish.bait == -1 || fish.location == -1 || fish.fishtype == -1 || fish.score == -1 || fish.weight == -1) {
		return null;
	}
	return fish;
}

function test() {
	var solution = [];

	var hookleft = hooks.map(function (a, b) { return b; });
	var distleft = dists.map(function (a, b) { return b; });
	var baitleft = baits.map(function (a, b) { return b; });
	var locsleft = locations.map(function (a, b) { return b; });
	var fishtypeleft = fishtypes.map(function (a, b) { return b; });

	var loc1 = randomint(0, 3);
	var loc2 = randomint(0, 2);
	if (loc2 >= loc1) { loc2 += 1; }
	locsleft.push(loc1);
	locsleft.push(loc2);

	for (var a = 0; a < 6; a++) {
		var obj = {};
		obj.fishtype = fishtypeleft.splice(randomint(0, fishtypeleft.length - 1), 1)[0];
		obj.location = locsleft.splice(randomint(0, locsleft.length - 1), 1)[0];
		obj.hook = hookleft.splice(randomint(0, hookleft.length - 1), 1)[0];
		obj.dist = distleft.splice(randomint(0, distleft.length - 1), 1)[0];
		obj.bait = baitleft.splice(randomint(0, baitleft.length - 1), 1)[0];
		solution.push(obj);

		qw(addzeros(fishtypes[a] + " " + locations[obj.location], 15, " ", true), hooks[obj.hook].n, dists[obj.dist].n, baits[obj.bait].n);
	}

	var solver = trackmode();
	solver.testsetlocations(solution);
	solver.drawall();

	function step() {
		var lastsuggest = solver.getSuggest();
		if (!lastsuggest) { return; }
		var bestscore = 0;
		var bestfish = -1;
		for (var a in solution) {
			if (solution[a].location != lastsuggest.location) { continue; }

			var score = fishScore(lastsuggest, solution[a].hook, solution[a].dist, solution[a].bait);
			if (score >= bestscore) {
				bestscore = score;
				bestfish = +a;
			}
		}
		var fish = lastsuggest;
		qw("Cought fish success: " + percentages[bestscore]);
		fish.score = bestscore;
		fish.fishtype = bestfish;

		solver.pushcatch(new FishCatch(fish));
		solver.drawall();
	}
	var wr = elcl("wrapper")[0];
	wr.insertBefore(eldiv(":input/button", { value: "Test Catch", onclick: step }), wr.firstChild);

	return step;
}

;
