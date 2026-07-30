using ControleGastos.API.Data;
using ControleGastos.API.DTOs;
using ControleGastos.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TotaisController : ControllerBase
{
    private readonly AppDbContext _context;

    public TotaisController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/Totais
    [HttpGet]
    public async Task<ActionResult<TotaisGeraisDto>> GetTotais()
    {
        var pessoas = await _context.Pessoas.Include(p => p.Transacoes).ToListAsync();

        var totaisPessoas = pessoas.Select(p =>
        {
            var receitas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Receita).Sum(t => t.Valor);
            var despesas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Despesa).Sum(t => t.Valor);
            return new TotalPessoaDto
            {
                Id = p.Id,
                Nome = p.Nome,
                TotalReceitas = receitas,
                TotalDespesas = despesas,
                Saldo = receitas - despesas
            };
        }).ToList();

        var totalReceitasGeral = totaisPessoas.Sum(p => p.TotalReceitas);
        var totalDespesasGeral = totaisPessoas.Sum(p => p.TotalDespesas);

        return new TotaisGeraisDto
        {
            Pessoas = totaisPessoas,
            TotalReceitasGeral = totalReceitasGeral,
            TotalDespesasGeral = totalDespesasGeral,
            SaldoLiquidoGeral = totalReceitasGeral - totalDespesasGeral
        };
    }
}
