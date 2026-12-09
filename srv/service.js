const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { PRHeaders } = this.entities;

    // Early numbering when clicking Create (draft NEW)
    this.before('NEW', PRHeaders.drafts, async (req) => {
        const activeCount = await SELECT.from(PRHeaders);
        const draftCount = await SELECT.from(PRHeaders.drafts);
        const nextNum = 1001 + activeCount.length + draftCount.length;
        req.data.PRNo = `PR-${nextNum}`;
        req.data.Status = 'DRAFT';
    });

    // Approve and Reject actions
    this.on('approve', PRHeaders, async (req) => {
        const { ID } = req.params[0]; //getting the ID from the request params
        await UPDATE(PRHeaders).set({ Status: 'APPROVED' }).where({ ID }); // waiting for the update to complete before proceeding
        req.info('Purchase Requisition approved.'); // Log an info message to the request
        return SELECT.one.from(PRHeaders).where({ ID }); // Return the updated record
    });

    this.on('reject', PRHeaders, async (req) => {
        const { ID } = req.params[0];
        console.log('Rejecting Purchase Requisition with ID:', ID);
        await UPDATE(PRHeaders).set({ Status: 'REJECTED' }).where({ ID });
        req.info('Purchase Requisition rejected.');
        return SELECT.one.from(PRHeaders).where({ ID });
    });
});
