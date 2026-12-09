namespace k1.pr;

entity PRHeader {
    key ID          : UUID;
    PRNo            : String(20);
    Requestor       : String(100);
    Approver        : String(100);
    Description     : String(255);
    Status          : String default 'DRAFT';
    TotalAmount     : Decimal(15,2) default 0;
    Items           : Composition of many PRItem
                      on Items.Header = $self;
}

entity PRItem {
    key ID          : UUID;
    Material        : String(100);
    Quantity        : Integer default 1;
    UnitPrice       : Decimal(15,2);
    Amount          : Decimal(15,2);
    Header          : Association to PRHeader;
}

entity Approver {
    key ID          : String(50);
    Name            : String(100);
}
