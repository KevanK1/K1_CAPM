sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"prmanagement/test/integration/pages/PRHeadersList.gen",
	"prmanagement/test/integration/pages/PRHeadersObjectPage.gen",
	"prmanagement/test/integration/pages/PRItemsObjectPage.gen"
], function (JourneyRunner, PRHeadersListGenerated, PRHeadersObjectPageGenerated, PRItemsObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('prmanagement') + '/test/flp.html#app-preview',
        pages: {
			onThePRHeadersListGenerated: PRHeadersListGenerated,
			onThePRHeadersObjectPageGenerated: PRHeadersObjectPageGenerated,
			onThePRItemsObjectPageGenerated: PRItemsObjectPageGenerated
        },
        async: true
    });

    return runner;
});

