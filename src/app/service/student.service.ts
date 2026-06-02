import { Injectable } from '@angular/core';
import { Istd, IstdRes } from '../model/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  editTodosub$:Subject<Istd>=new Subject()
StudentArr: Array<Istd> = [
  {
    fname: 'Rahul',
    lname: 'Sharma',
    email: 'rahul.sharma@gmail.com',
    stdid: 'ST101'
  },
  {
    fname: 'Priya',
    lname: 'Patil',
    email: 'priya.patil@gmail.com',
    stdid: 'ST102'
  },
  {
    fname: 'Amit',
    lname: 'Kulkarni',
    email: 'amit.kulkarni@gmail.com',
    stdid: 'ST103'
  },
  {
    fname: 'Sneha',
    lname: 'Deshmukh',
    email: 'sneha.deshmukh@gmail.com',
    stdid: 'ST104'
  },
  {
    fname: 'Rohit',
    lname: 'Jadhav',
    email: 'rohit.jadhav@gmail.com',
    stdid: 'ST105'
  },
  {
    fname: 'Pooja',
    lname: 'Joshi',
    email: 'pooja.joshi@gmail.com',
    stdid: 'ST106'
  },
  {
    fname: 'Vikas',
    lname: 'Pawar',
    email: 'vikas.pawar@gmail.com',
    stdid: 'ST107'
  },
  {
    fname: 'Neha',
    lname: 'Chavan',
    email: 'neha.chavan@gmail.com',
    stdid: 'ST108'
  }
];
  constructor() { }

  fetchstd(): Observable<Istd[]> {
    return of(this.StudentArr)
  }

  createstd(std: Istd): Observable<IstdRes>{
    this.StudentArr.push(std)
    let res = {
      msg: `new todo item ${std.fname} is added successfully!!!`,
      data: std
    }
    return of(res)
  }

 removestd(remove:string): Observable<IstdRes> {
  let get_index = this.StudentArr.findIndex(t => t.stdid === remove);
  let removestd = this.StudentArr.splice(get_index, 1);

  return of({
    msg: `The student ${removestd[0].fname} is removed successfully!!!`,
    data: removestd[0]
  });
}

  updatestd(edit:Istd):Observable<IstdRes>{
     let get_index=this.StudentArr.findIndex(t=>t.stdid===edit.stdid)
     this.StudentArr[get_index]=edit
     
     return of({
      msg:`the student ${edit.fname} is updated successfully!!!`,
      data:edit
     })

  }

}
