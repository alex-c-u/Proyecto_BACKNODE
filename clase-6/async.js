function taskAsync(callback) {
    setTimeout(function () {
        console.log('Tarea asincrónica completada.');
        callback();
    }, 3000)
};
console.log('Inicio de la tarea.');
taskAsync(function () {
    console.log('Fin de la tarea.');
});

async function executeAsyncTask() {
    console.log('Inicio de la tarea.');
    try {
        const result = await taskAsync();
        console.log(result);
    } catch (error) {
        console.log(error);
    } finally {
        console.log('Fin de la tarea.')
    }
}
executeAsyncTask();
console.log('otra tarea')