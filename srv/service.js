const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { PRHeaders, PRItems } = this.entities;

    async function recalculateHeaderTotal(headerID) {
        if (!headerID) return;
        const items = await SELECT.from(PRItems.drafts).where({ Header_ID: headerID });
        const total = items.reduce((sum, item) => sum + (Number(item.Amount) || 0), 0);
        await UPDATE(PRHeaders.drafts).set({ TotalAmount: total }).where({ ID: headerID });
    }

    // Calculate item Amount & header TotalAmount whenever Quantity or UnitPrice changes in draft
    this.before(['CREATE', 'UPDATE'], PRItems.drafts, async (req) => {
        const existing = req.data.ID
            ? await SELECT.one.from(PRItems.drafts).where({ ID: req.data.ID })
            : {};
        const qty = req.data.Quantity !== undefined ? Number(req.data.Quantity) : (Number(existing?.Quantity) || 0);
        const price = req.data.UnitPrice !== undefined ? Number(req.data.UnitPrice) : (Number(existing?.UnitPrice) || 0);
        req.data.Amount = qty * price;
    });

    this.before('DELETE', PRItems.drafts, async (req) => {
        if (req.data.ID) {
            const item = await SELECT.one.from(PRItems.drafts).where({ ID: req.data.ID });
            req._headerID = item?.Header_ID;
        }
    });

    this.after(['CREATE', 'UPDATE', 'DELETE'], PRItems.drafts, async (data, req) => {
        const itemID = data?.ID || req.data?.ID;
        const headerID = req._headerID || data?.Header_ID || req.data?.Header_ID ||
            (itemID && (await SELECT.one.from(PRItems.drafts).where({ ID: itemID }))?.Header_ID);
        await recalculateHeaderTotal(headerID);
    });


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
