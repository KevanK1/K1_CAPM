using { k1.pr as db } from '../db/schema';

service PRService {

    entity PRHeaders as projection on db.PRHeader;

    entity PRItems as projection on db.PRItem;

}