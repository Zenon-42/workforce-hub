using { cuid, managed } from '@sap/cds/common';

namespace workforce.hub;

entity Departments : cuid, managed {
  name        : String(80) not null;
  description : String(255);
  employees   : Association to many Employees on employees.department = $self;
}

entity Employees : cuid, managed {
  firstName    : String(60) not null;
  lastName     : String(60) not null;
  email        : String(120) not null;
  hireDate     : Date;
  department   : Association to Departments not null;
  assignments  : Association to many Assignments on assignments.employee = $self;
  leaveRequests: Composition of many LeaveRequests on leaveRequests.employee = $self;
}

entity Projects : cuid, managed {
  name        : String(100) not null;
  description : String(255);
  startDate   : Date;
  endDate     : Date;
  status      : String enum {
    planned;
    active;
    completed;
  } default #planned;
  assignments : Composition of many Assignments on assignments.project = $self;
}

entity Assignments : cuid, managed {
  employee   : Association to Employees not null;
  project    : Association to Projects not null;
  role       : String(80);
  assignedOn : Date;
}

entity LeaveRequests : cuid, managed {
  employee  : Association to Employees not null;
  startDate : Date not null;
  endDate   : Date not null;
  reason    : String(255) not null;
  status    : String enum {
    pending;
    approved;
    rejected;
  } default #pending;
}
