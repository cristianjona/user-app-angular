import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User } from '../models/user';
import { UserComponent } from "./user/user.component";
import { UserFormComponent } from "./user-form/user-form.component";
import Swal from 'sweetalert2';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./navbar/navbar.component";
import { SharingDataService } from '../services/sharing-data.service';

@Component({
  selector: 'user-app',
  standalone: true,
  imports: [RouterOutlet /*UserComponent, UserFormComponent*/, NavbarComponent],
  templateUrl: './user-app.component.html',
})
export class UserAppComponent implements OnInit {


  users: User[] = [];

  //userSelected: User;

  open: boolean = false;

  constructor(private service: UserService, private router: Router, private sharingData: SharingDataService) {
    //this.userSelected = new User();
  }

  ngOnInit(): void {
    this.service.findAll().subscribe(users => this.users = users);

    this.addUser();
    this.removeUser();
    //this.updateUser();
  }

  addUser() {
    this.sharingData.newUserEventEmitter.subscribe(user => {
      if (user.id > 0) {
        this.users = this.users.map(u => (u.id == user.id) ? { ...user } : u)
      } else {

        this.users = [...this.users, { ...user, id: new Date().getTime() }];
      }

      this.router.navigate(['/users'], { state: { users: this.users } });
      Swal.fire({
        title: "Guardado!",
        text: "Usuario guardado con exito!",
        icon: "success"
      });
      //this.userSelected = new User();
    });

    //this.setOpen();
  }

  removeUser() {
    this.sharingData.idUserEventEmitter.subscribe(id => {
      Swal.fire({
        title: "Seguro que desea eliminar el usuario?",
        text: "Cuidado el usaurio sera eliminado del sistema!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si!"
      }).then((result) => {
        if (result.isConfirmed) {

          this.router.navigate(['users/create'], { skipLocationChange: true }).then(() => {
            this.router.navigate(['/users'], { state: { users: this.users } });
          });

          this.users = this.users.filter(e => e.id != id);
          Swal.fire({
            title: "Eliminado!",
            text: "Usuario eliminado con exito.",
            icon: "success"
          });
        }
      });
    });

  }

  /*updateUser(): void {

    this.sharingData.selectedUserEventEmitter.subscribe(user => {

      this.userSelected = { ...user };
    });
    //this.setOpen();
  }*/

  setOpen() {
    this.open = !this.open;
  }

}
stat