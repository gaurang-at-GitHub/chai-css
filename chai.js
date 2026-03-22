document.addEventListener('DOMContentLoaded', function () {
    var chai = { elaichi: '#a8d5ba', rose: '#f4a7bb', paan: '#2e8b57', adrak: '#d4a259', kesar: '#e8a735', chai: '#b5651d' };

    var all = document.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
        var el = all[i];
        var list = el.className.split(' ');
        var chaiClasses = [];

        for (var j = 0; j < list.length; j++) {
            if (!list[j].startsWith('chai-')) continue;
            chaiClasses.push(list[j]);
            var parts = list[j].split('-');

            if (parts[1] === 'p') el.style.padding = parts[2] + 'px';
            if (parts[1] === 'm') el.style.margin = parts[2] + 'px';
            if (parts[1] === 'bg') el.style.backgroundColor = chai[parts[2]] || parts[2];
            if (parts[1] === 'color') el.style.color = chai[parts[2]] || parts[2];
            if (parts[1] === 'fs') el.style.fontSize = parts[2] + 'px';
            if (parts[1] === 'fw') el.style.fontWeight = parts[2];
            if (parts[1] === 'rounded') el.style.borderRadius = parts[2] + 'px';
            if (list[j] === 'chai-text-center') el.style.textAlign = 'center';
        }

        if (chaiClasses.length > 0) {
            el.style.cursor = 'pointer';
            el.setAttribute('data-chai-classes', chaiClasses.join(', '));

            el.onclick = function () {
                var classes = this.getAttribute('data-chai-classes');
                var styles = this.style.cssText;
                alert('Chai Classes:\n' + classes + '\n\nInline Styles:\n' + styles);
            };
        }
    }
});
