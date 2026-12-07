(function () {
    function openRequestFormsInNewTab() {
        document.querySelectorAll(
            '#RightSidebarLayout .post.medium a.button.color'
        ).forEach(function (link) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener');
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            openRequestFormsInNewTab
        );
    } else {
        openRequestFormsInNewTab();
    }
})();
