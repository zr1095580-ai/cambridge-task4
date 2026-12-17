import { Injectable, signal, computed, inject } from '@angular/core';
import { TrainingCenterService } from './training-center.service';
@Injectable({providedIn:'root'}) export class CenterContextService {
 private centers=inject(TrainingCenterService); private selected=signal<number|null>(null);
 readonly selectedId=this.selected.asReadonly(); readonly center=computed(()=>this.centers.findById(this.selectedId() ?? -1));
 select(id:number|null){if(id!==null && !this.centers.findById(id)) throw new Error('Unknown center'); this.selected.set(id);}
}
