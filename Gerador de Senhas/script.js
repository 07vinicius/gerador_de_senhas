function getChartTypes() {
    const uppercase = document.querySelector('#letra_maiuscula').checked;
    const lowercase = document.querySelector('#letra_minuscula').checked;
    const number = document.querySelector('#numero').checked;
    const specialCharacter = document.querySelector('#caracteres_especiais').checked;

    const charTypes = [];

    if (uppercase) {
        charTypes.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    }

    if (lowercase) {
        charTypes.push('abcdefghijklmnopqrstuvwxyz');
    }

    if (number) {
        charTypes.push('0123456789');
    }

    if (specialCharacter) {
        charTypes.push('!@#$%^&*()_-+={}[]|\\/?><:;"\'.,~`');
    }

    return charTypes;
}

function generatePassword(size, charTypes) {
    let passwordGenerated = '';
    const selectedChars = charTypes.join('');

    charTypes.forEach(type => {
        passwordGenerated += type[Math.floor(Math.random() * type.length)];
    });

    while (passwordGenerated.length < size) {
        passwordGenerated += selectedChars[Math.floor(Math.random() * selectedChars.length)];
    }

    passwordGenerated = passwordGenerated.split('').sort(() => Math.random() - 0.5).join('');

    return passwordGenerated;
}

document.querySelector('#gerar').addEventListener('click', function () {
    const charTypes = getChartTypes();

    const passwordGenerated = generatePassword(8, charTypes);

    document.querySelector('#senha').textContent = passwordGenerated;
});
