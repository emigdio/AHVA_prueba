using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AHVA_api.Data;
using AHVA_api.Entities; // Ajusta esto si tu ApplicationDbContext está en la raíz

namespace AHVA_api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public AuthController(ApplicationDbContext context)
    {
        _context = context;
    }

    // Endpoint: POST api/auth/login
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {

        var usuario = await _context.Usuarios
            .FirstOrDefaultAsync(u => u.Dni == request.Dni && u.Activo);

        if (usuario == null || usuario.PasswordHash != request.Password)
        {
            return Unauthorized(new { exitoso = false, mensaje = "Credenciales incorrectas o usuario inactivo." });
        }

        return Ok(new { 
            exitoso = true, 
            mensaje = "¡Inicio de sesión correcto!", 
            nombreUsuario = usuario.NombreCompleto 
        });
    }

    // Endpoint: POST api/auth/registrar
    [HttpPost("registrar")]
    public async Task<IActionResult> Registrar([FromBody] RegistroRequest request)
    {
        // 1. Validar si el DNI ya existe
        var existe = await _context.Usuarios.AnyAsync(u => u.Dni == request.Dni);
        if (existe)
        {
            return BadRequest(new { exitoso = false, mensaje = "El DNI ya se encuentra registrado." });
        }

        // 2. Crear la entidad del usuario (Guardamos texto plano temporalmente para pruebas)
        var nuevoUsuario = new Usuario
        {
            Dni = request.Dni,
            PasswordHash = request.Password, // En producción usaremos Bcrypt o Argon2
            NombreCompleto = request.NombreCompleto,
            Activo = true
        };

        // 3. Guardar en SQL Server dentro de Docker
        _context.Usuarios.Add(nuevoUsuario);
        await _context.SaveChangesAsync();

        return Ok(new { exitoso = true, mensaje = "¡Usuario registrado con éxito!" });
    }

}

public class LoginRequest
{
    public string Dni { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class RegistroRequest
{
    public string Dni { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string NombreCompleto { get; set; } = string.Empty;
}