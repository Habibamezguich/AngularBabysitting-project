import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listuser',
  templateUrl: './listuser.component.html',
  styleUrls: ['./listuser.component.css']
})
export class ListuserComponent implements OnInit {
  constructor(private route:Router){}
  users = [
    { firstName: 'Student', lastName: 'One',role: 'babysitter' },
    { firstName: 'Parent', lastName: 'One', role: 'parent'},
    { firstName: 'Student', lastName: 'Two', role: 'babysitter'},
    { firstName: 'Parent', lastName: 'Two', role: 'parent'}
  ];
  ngOnInit(): void{
  }
  updateUser()
  {
//updateuser
this.route.navigate(['/updateuser'])
  }
  
  deleteUser()
  {
    
  }
}

