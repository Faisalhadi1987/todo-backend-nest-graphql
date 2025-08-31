import { Field, InputType, registerEnumType } from '@nestjs/graphql';

export enum TodoSortField {
  CREATED_AT = 'CREATED_AT',
  DUE_DATE = 'DUE_DATE',
  PRIORITY = 'PRIORITY',
  TITLE = 'TITLE'
}
registerEnumType(TodoSortField, { name: 'TodoSortField' });

export enum SortDirection {
  ASC = 'ASC',
  DESC = 'DESC'
}
registerEnumType(SortDirection, { name: 'SortDirection' });

@InputType()
export class TodoSort {
  @Field(() => TodoSortField)
  field!: TodoSortField;

  @Field(() => SortDirection)
  direction!: SortDirection;
}
