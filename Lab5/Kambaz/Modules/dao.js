import Database from "../Database/index.js";
import { v4 as uuidv4 } from "uuid";

export function createModule(module) {
    const newModule = { ...module, _id: uuidv4() };
    Database.modules = [...Database.modules, newModule];
    return newModule;
}   

export function findModulesForCourse(courseId) {
    const {modules} = Database;
    console.log("Course ID:", courseId);
    const courseModules = modules.filter((module) => module.course === courseId);
    console.log("Modules in DAO:", courseModules);
    return courseModules;
}

export function deleteModule(moduleId) {
    const {modules} = Database;
    Database.modules = modules.filter((module) => module._id !== moduleId);
}

export function updateModule(moduleId, moduleUpdates) {
    const {modules} = Database;
    const module = modules.find((module) => module._id === moduleId);
    Object.assign(module, moduleUpdates);
    return module;
}
