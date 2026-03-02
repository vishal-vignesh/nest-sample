import { Module } from '@nestjs/common'; 
import { KitchenModule } from './kitchen/kitchen.module'; 
//import { BillModule } from './bill/bill.module'; 
 
@Module({ 
    imports: [KitchenModule], 
}) 
export class AppModule {} 
