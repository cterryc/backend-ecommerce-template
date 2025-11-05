import SibApiV3Sdk from 'sib-api-v3-sdk'

// Configurar cliente de Brevo
const defaultClient = SibApiV3Sdk.ApiClient.instance
const apiKey = defaultClient.authentications['api-key']
apiKey.apiKey = process.env.BREVO_API_KEY

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi()

export const sendResetPasswordEmail = async (userEmail, name, resetToken) => {
  console.log('sendResetPasswordEmail: ', userEmail, name)
  try {
    // URL de reset - ajusta según tu frontend
    const resetUrl = `${
      process.env.FRONTEND_URL || 'http://localhost:3001'
    }/api/auth/reset-password?token=${resetToken}`

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail()

    sendSmtpEmail.subject = 'Restablecer tu contraseña'
    sendSmtpEmail.htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Restablecer Contraseña</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background-color: #ffffff; padding: 30px; border: 1px solid #dee2e6; }
            .footer { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; color: #6c757d; }
            .btn { display: inline-block; padding: 12px 30px; background-color: #007bff; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
            .btn:hover { background-color: #0056b3; }
            .warning { background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0; }
            .token { background-color: #f8f9fa; padding: 10px; border-radius: 5px; font-family: monospace; word-break: break-all; margin: 15px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔐 Restablecer Contraseña</h1>
            </div>
            
            <div class="content">
              <p>Hola,</p>
              
              <p>Has solicitado restablecer tu contraseña. Haz clic en el siguiente botón para crear una nueva contraseña:</p>
              
              <div style="text-align: center;">
                <a href="${resetUrl}" class="btn">Restablecer Contraseña</a>
              </div>
              
              <p>O copia y pega este enlace en tu navegador:</p>
              <div class="token">${resetUrl}</div>
              
              <div class="warning">
                <strong>⚠️ Importante:</strong>
                <ul>
                  <li>Este enlace expirará en <strong>1 hora</strong></li>
                  <li>Si no solicitaste este cambio, ignora este email</li>
                  <li>Por seguridad, no compartas este enlace con nadie</li>
                </ul>
              </div>
              
              <p>Si tienes problemas con el botón, aquí tienes tu token de restablecimiento:</p>
              <div class="token">${resetToken}</div>
            </div>
            
            <div class="footer">
              <p>Este es un email automático, por favor no respondas a este mensaje.</p>
              <p>Si no solicitaste este cambio de contraseña, puedes ignorar este email de forma segura.</p>
            </div>
          </div>
        </body>
      </html>
    `

    sendSmtpEmail.textContent = `
      Restablecer Contraseña
      
      Hola,
      
      Has solicitado restablecer tu contraseña. Visita el siguiente enlace para crear una nueva contraseña:
      
      ${resetUrl}
      
      O usa este token: ${resetToken}
      
      IMPORTANTE:
      - Este enlace expirará en 1 hora
      - Si no solicitaste este cambio, ignora este email
      - Por seguridad, no compartas este enlace con nadie
      
      Si tienes problemas, contacta con nuestro soporte.
    `

    sendSmtpEmail.sender = {
      name: process.env.EMAIL_FROM_NAME || 'Tu Ecommerce',
      email: process.env.EMAIL_FROM_ADDRESS || 'noreply@tudominio.com'
    }

    sendSmtpEmail.to = [
      {
        email: 'ginluismartel@gmail.com', // esto es de prueba
        name
      }
    ]

    // Enviar email
    const data = await apiInstance.sendTransacEmail(sendSmtpEmail)
    console.log('✅ Email enviado exitosamente:', data)
    return data
  } catch (error) {
    console.error('❌ Error enviando email:', error)
    throw new Error(`Error al enviar email: ${error.message}`)
  }
}

export const sendWelcomeEmail = async (userEmail, userName) => {
  try {
    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail()

    sendSmtpEmail.subject = '¡Bienvenido a nuestro ecommerce!'
    sendSmtpEmail.htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Bienvenido</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #28a745; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background-color: #ffffff; padding: 30px; border: 1px solid #dee2e6; }
            .footer { background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; color: #6c757d; }
            .btn { display: inline-block; padding: 12px 30px; background-color: #007bff; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 ¡Bienvenido ${userName}!</h1>
            </div>
            
            <div class="content">
              <p>¡Gracias por registrarte en nuestro ecommerce!</p>
              
              <p>Tu cuenta ha sido creada exitosamente y ya puedes comenzar a explorar nuestros productos.</p>
              
              <div style="text-align: center;">
                <a href="${
                  process.env.FRONTEND_URL || 'http://localhost:5173'
                }" class="btn">Explorar Productos</a>
              </div>
              
              <p>Si tienes alguna pregunta, no dudes en contactarnos.</p>
              
              <p>¡Disfruta tu experiencia de compra!</p>
            </div>
            
            <div class="footer">
              <p>Gracias por elegirnos</p>
            </div>
          </div>
        </body>
      </html>
    `

    sendSmtpEmail.sender = {
      name: process.env.EMAIL_FROM_NAME || 'Tu Ecommerce',
      email: process.env.EMAIL_FROM_ADDRESS || 'noreply@tudominio.com'
    }

    sendSmtpEmail.to = [
      {
        email: userEmail
      }
    ]

    const data = await apiInstance.sendTransacEmail(sendSmtpEmail)
    console.log('✅ Email de bienvenida enviado:', data)
    return data
  } catch (error) {
    console.error('❌ Error enviando email de bienvenida:', error)
    throw new Error(`Error al enviar email de bienvenida: ${error.message}`)
  }
}

export default {
  sendResetPasswordEmail,
  sendWelcomeEmail
}
