using PRService as service from '../../srv/service';

annotate service.PRHeaders with @(
    UI.Identification : [
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'PRService.approve',
            Label : 'Approve',
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action : 'PRService.reject',
            Label : 'Reject',
        },
    ],
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'PRNo',
                Value : PRNo,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Requestor',
                Value : Requestor,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Description',
                Value : Description,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Status',
                Value : Status,
            },
            {
                $Type : 'UI.DataField',
                Label : 'TotalAmount',
                Value : TotalAmount,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Approver',
                Value : Approver,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'ItemsFacet',
            Label : 'PR Items',
            Target : 'Items/@UI.LineItem',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'PRNo',
            Value : PRNo,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Requestor',
            Value : Requestor,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Description',
            Value : Description,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Status',
            Value : Status,
        },
        {
            $Type : 'UI.DataField',
            Label : 'TotalAmount',
            Value : TotalAmount,
        },
    ],
);

annotate service.PRItems with @(
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'Material',
            Value : Material,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Quantity',
            Value : Quantity,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Unit Price',
            Value : UnitPrice,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Amount',
            Value : Amount,
        },
    ]
);