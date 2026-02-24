const message1: string = readline();
const message2: string = readline();
const message3: string = readline();

function xorHex(hex1: string, hex2: string): string {
    let result = "";

    for (let i = 0; i < hex1.length; i += 2) {
        //parse characters
        const byte1 = parseInt(hex1.substr(i, 2), 16);
        const byte2 = parseInt(hex2.substr(i, 2), 16);
        //xor in typescript
        const xorByte = byte1 ^ byte2;

        result += xorByte.toString(16).padStart(2, "0");
    }

    return result;
}


function hexToAscii(hex: string): string {
    //initialise 
    let result = "";
    
    for (let i = 0; i < hex.length; i += 2) {
        const byte = parseInt(hex.substr(i, 2), 16);
        result += String.fromCharCode(byte);
    }

    return result;
}

const clearHex = xorHex(xorHex(message1, message2), message3);
console.log(hexToAscii(clearHex));
