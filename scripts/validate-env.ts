/**
 * Environment Validation Script
 * Run this in development to validate your .env file
 */

// Load environment variables from .env
import 'dotenv/config';
import { envConfig } from '../app/lib/env';

try {
  console.log('✅ Environment validation successful!\n');
  
  const env = envConfig.get();
  
  console.log('📋 Configuration Summary:');
  console.log('─────────────────────────');
  console.log(`Database: ${env.DATABASE_URL ? '✅ Configured' : '❌ Missing'}`);
  console.log(`Auth Secret: ${env.AUTH_SECRET ? '✅ Configured' : '❌ Missing'}`);
  console.log(`Auth URL: ${env.AUTH_URL}`);
  console.log(`\nAI Providers:`);
  console.log(`  - Gemini: ${envConfig.isProviderEnabled('gemini') ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`  - OpenAI: ${envConfig.isProviderEnabled('openai') ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`  - DeepSeek: ${envConfig.isProviderEnabled('deepseek') ? '✅ Enabled' : '❌ Disabled'}`);
  console.log(`\nDefault Provider: ${envConfig.aiProvider}`);
  console.log(`\nMidtrans:`);
  console.log(`  - Server Key: ${envConfig.midtransServerKey ? '✅ Configured' : '❌ Missing'}`);
  console.log(`  - Client Key: ${envConfig.midtransClientKey ? '✅ Configured' : '❌ Missing'}`);
  console.log(`  - Production Mode: ${envConfig.isMidtransProduction ? 'Yes' : 'No (Sandbox)'}`);
  console.log(`\nEnvironment: ${envConfig.nodeEnv}`);
  console.log('─────────────────────────\n');
  
  // Warnings
  const warnings: string[] = [];
  const errors: string[] = [];
  
  if (env.AUTH_SECRET === 'dev-secret-for-development-only' || env.AUTH_SECRET.includes('your-auth-secret')) {
    if (envConfig.isProduction) {
      errors.push('❌ AUTH_SECRET must be changed in production!');
    } else {
      warnings.push('⚠️  AUTH_SECRET is using development default. Change it in production!');
    }
  }
  
  if (!envConfig.geminiApiKey && !envConfig.openaiApiKey && !envConfig.deepseekApiKey) {
    warnings.push('⚠️  No AI provider configured. At least one API key is required for AI features.');
  }
  
  if (!envConfig.midtransServerKey || !envConfig.midtransClientKey) {
    warnings.push('⚠️  Midtrans not configured. Payment features will not work.');
  }
  
  if (errors.length > 0) {
    console.log('❌ Errors:');
    errors.forEach(e => console.log(`   ${e}`));
    console.log('');
    process.exit(1);
  }
  
  if (warnings.length > 0) {
    console.log('⚠️  Warnings:');
    warnings.forEach(w => console.log(`   ${w}`));
    console.log('');
  }
  
  process.exit(0);
} catch (error) {
  console.error('❌ Environment validation failed!');
  console.error(error);
  process.exit(1);
}
