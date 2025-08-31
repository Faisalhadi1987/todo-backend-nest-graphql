"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoSort = exports.SortDirection = exports.TodoSortField = void 0;
const graphql_1 = require("@nestjs/graphql");
var TodoSortField;
(function (TodoSortField) {
    TodoSortField["CREATED_AT"] = "CREATED_AT";
    TodoSortField["DUE_DATE"] = "DUE_DATE";
    TodoSortField["PRIORITY"] = "PRIORITY";
    TodoSortField["TITLE"] = "TITLE";
})(TodoSortField || (exports.TodoSortField = TodoSortField = {}));
(0, graphql_1.registerEnumType)(TodoSortField, { name: 'TodoSortField' });
var SortDirection;
(function (SortDirection) {
    SortDirection["ASC"] = "ASC";
    SortDirection["DESC"] = "DESC";
})(SortDirection || (exports.SortDirection = SortDirection = {}));
(0, graphql_1.registerEnumType)(SortDirection, { name: 'SortDirection' });
let TodoSort = class TodoSort {
};
exports.TodoSort = TodoSort;
__decorate([
    (0, graphql_1.Field)(() => TodoSortField),
    __metadata("design:type", String)
], TodoSort.prototype, "field", void 0);
__decorate([
    (0, graphql_1.Field)(() => SortDirection),
    __metadata("design:type", String)
], TodoSort.prototype, "direction", void 0);
exports.TodoSort = TodoSort = __decorate([
    (0, graphql_1.InputType)()
], TodoSort);
//# sourceMappingURL=todo-sort.input.js.map