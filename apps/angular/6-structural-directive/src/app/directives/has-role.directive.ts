import { DestroyRef, Directive, inject, input, OnInit, TemplateRef, ViewContainerRef } from "@angular/core";
import { UserStore } from "../user.store";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Role, User } from "../user.model";

@Directive({
    selector:"[hasRole]"
})
class HasRoleDirective implements OnInit{
    
    private templateRef = inject(TemplateRef);
    private viewContainerRef = inject(ViewContainerRef);
    private store  = inject(UserStore);
    private hasRole = input.required<Role|Role[]>();
    private destroyRef = inject(DestroyRef)

    ngOnInit(): void {
        this.store.user$.pipe(
            takeUntilDestroyed()
        ).subscribe({
            next: (user:User|undefined)=>{
                if(user){
                    
                }
            },
            error:()=>{

            },
            complete:()=>{

            }
        })
    }


}