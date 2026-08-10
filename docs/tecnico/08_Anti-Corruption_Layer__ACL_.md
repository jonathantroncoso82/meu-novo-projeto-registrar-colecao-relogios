# Anti-Corruption Layer (ACL)

## Objetivo
Isolar o domínio interno (NestJS) de variações nos contratos externos (Vercel Blob, Cloudinary, NextAuth).

## Adaptadores ACL

### 1. StorageAdapter
```typescript
interface StoragePort {
  uploadImage(buffer: Buffer, filename: string): Promise<string>;
  deleteImage(url: string): Promise<void>;
}
// Implementações: VercelBlobAdapter | CloudinaryAdapter
```
O domínio nunca referencia SDK externo diretamente; troca de provider = nova implementação.

### 2. AuthClaimsAdapter
```typescript
interface AuthClaims {
  userId: string;
  role: 'colecionador' | 'admin' | 'visitante';
}
// Extrai claims do JWT sem acoplar ao formato NextAuth
```

### 3. ExportAdapter
```typescript
interface ExportPort {
  generatePDF(data: RelogioDTO[]): Promise<Buffer>;
  generateCSV(data: RelogioDTO[]): Promise<string>;
}
// Implementação: PdfKitAdapter | CsvStringifyAdapter
```

## Benefícios
- Troca de Cloudinary → S3 sem alterar domínio
- Testes unitários com mocks simples das interfaces
- Domínio permanece agnóstico a infraestrutura
