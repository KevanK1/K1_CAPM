using { k1.pr as db } from '../db/schema';

service PRService {

    @odata.draft.enabled
    entity PRHeaders as projection on db.PRHeader actions{
        action approve();
        action reject();
    };

        annotate PRHeaders with {
        PRNo        @Core.Computed;
        Status      @Core.Computed;
        TotalAmount @Core.Computed;
        Approver    @(
            Common.ValueListWithFixedValues : true,
            Common.ValueList : {
                CollectionPath : 'Approvers',
                Parameters : [
                    { $Type : 'Common.ValueListParameterInOut', LocalDataProperty : Approver, ValueListProperty : 'ID' },
                    { $Type : 'Common.ValueListParameterDisplayOnly', ValueListProperty : 'Name' }
                ]
            }
        );
    };

    entity PRItems as projection on db.PRItem;

    @readonly
    entity Approvers as projection on db.Approver;

}