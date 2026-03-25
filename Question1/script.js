document.getElementById('compare-btn').addEventListener('click', function () {
    const expected = document.getElementById('expected').value;
    const actual = document.getElementById('actual').value;
    const result = document.getElementById('result');

    result.innerHTML = '';
    result.className = '';

    if (expected.trim() === '' && actual.trim() === '') {
        result.innerHTML = '<li>Please enter text in both text areas.</li>';
        return;
    }

    const expLines = expected.split('\n');
    const actLines = actual.split('\n');
    let hasDiff = false;

    const maxLen = Math.max(expLines.length, actLines.length);

    for (let i = 0; i < maxLen; i++) {
        if (expLines[i] !== actLines[i]) {
            hasDiff = true;
            const li = document.createElement('li');
            li.textContent = `Line ${i + 1}:\n  < ${expLines[i] ?? ''}\n  > ${actLines[i] ?? ''}`;
            result.appendChild(li);
        }
    }

    if (expLines.length !== actLines.length) {
        hasDiff = true;
        const li = document.createElement('li');
        li.textContent = `Lengths differ: < ${expLines.length}, > ${actLines.length}`;
        result.appendChild(li);
    }

    if (hasDiff) {
        result.className = 'change';
        const msg = document.createElement('p');
        msg.textContent = 'Texts are different';
        result.before(msg);
    } else {
        result.className = 'nochange';
        result.innerHTML = '<li>No differences found</li>';
    }
});

document.getElementById('clear-btn').addEventListener('click', function () {
    document.getElementById('expected').value = '';
    document.getElementById('actual').value = '';

    const result = document.getElementById('result');

    result.innerHTML = '';

    const msg = result.previousElementSibling;
    if (msg && msg.tagName === 'P') msg.remove();
});