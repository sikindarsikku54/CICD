module.exports = async function (srv) {
  srv.on('sayHello', async () => {
    return `Hello! Secret value is: ${process.env.Password}`
  })
}