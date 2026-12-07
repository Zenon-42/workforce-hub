using { workforce.hub as db } from '../db/schema';

@(path: '/reports')
service ReportsService {
  @readonly
  entity Departments as projection on db.Departments;

  @readonly
  entity Projects as projection on db.Projects;
}
