import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../../models/user';
import { Router, RouterLink, RouterModule } from "@angular/router";
import { UserService } from '../../services/user.service';
import { SharingDataService } from '../../services/sharing-data.service';

@Component({
  selector: 'user',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './user.component.html',
})
export class UserComponent {

  title: string = "Listado de usuarios";

  @Input() users: User[] = [];

  //@Output() idUserEventEmitter = new EventEmitter();

  //@Output() selectedUserEventEmitter = new EventEmitter();

  constructor(private servive: UserService, private sharingData: SharingDataService, private router: Router) {

    if (router.getCurrentNavigation()?.extras.state) {

      this.users = router.getCurrentNavigation()?.extras.state!['users'];
    } else {
      this.servive.findAll().subscribe(users => this.users = users);
    }

  }

  onRemoveUser(id: number) {
    /*const confirmRemove = confirm("¿Estas seguro que desea eliminar ?");
    if (confirmRemove) {
      this.idUserEventEmitter.emit(id);
    }*/
    this.sharingData.idUserEventEmitter.emit(id);
    console.log(id, 'remove')
  }

  onUpdateUser(user: User) {
    //this.sharingData.selectedUserEventEmitter.emit(user);
    this.router.navigate(['/users/edit', user.id], { state: { user } });
    console.log('update', user)
  }

}
