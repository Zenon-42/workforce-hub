using { workforce.hub as db } from '../db/schema';

@(path: '/workforce')
service WorkforceService {
  @odata.draft.enabled
  entity Departments as projection on db.Departments;

  entity Employees as projection on db.Employees;
  entity Projects as projection on db.Projects;
  entity Assignments as projection on db.Assignments;
  entity LeaveRequests as projection on db.LeaveRequests;

  @requires: 'Approver'
  action approveLeave(ID: UUID) returns LeaveRequests;
}
