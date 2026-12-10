# FitPlanner PRO — projeto Android APK

Este projeto empacota a aplicação web em um aplicativo Android nativo (WebView), com interface local e dados guardados no próprio aparelho. O uso básico não exige hospedagem nem conexão com internet. A internet é usada apenas para abrir os vídeos demonstrativos externos.

## Gerar APK automaticamente (sem instalar Android Studio)
1. Crie uma conta gratuita no GitHub, se ainda não tiver.
2. Crie um repositório novo e envie todos os arquivos desta pasta para a branch `main`.
3. Abra a aba **Actions** do repositório.
4. Selecione **Build FitPlanner PRO APK** e clique em **Run workflow** (ou aguarde o build após o primeiro push).
5. Quando terminar, abra a execução e baixe o artefato **FitPlanner-PRO-debug-APK**.
6. Extraia o ZIP do artefato e instale `app-debug.apk` no Android. Se solicitado, permita instalação pelo navegador/gerenciador de arquivos.

## Gerar localmente
Abra a pasta no Android Studio e aguarde a sincronização do Gradle; depois escolha **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Identificação
- Application ID debug: `com.fitplanner.pro.debug`
- Nome: FitPlanner PRO
- Orientação: retrato
- Min Android: 6.0 (API 23)
- Dados: armazenamento local do WebView (limpar dados do app apaga o histórico).

Observação: este pacote contém o projeto-fonte Android e automação de compilação. O APK binário precisa ser compilado pelo Android SDK/Gradle no GitHub Actions ou Android Studio; este ambiente não possui Android SDK instalado.


## Atualização 1.1.0 — Agenda semanal
- Nova aba **Agenda** na navegação inferior.
- Visualização de segunda a domingo com navegação entre semanas.
- Prévia do treino de cada dia, incluindo exercícios, séries, repetições e cardio.
- Identificação de treinos programados, concluídos, pendentes e dias de descanso.
- Botão para abrir diretamente a ficha de qualquer dia programado.
- Atualização Android com `versionCode 2` e `versionName 1.1.0`.

### Atualizar o repositório existente
Extraia o ZIP de atualização e envie o conteúdo da pasta do projeto para a raiz do repositório GitHub `vgomesd/fitplanner-pro`, substituindo os arquivos existentes quando solicitado. Faça o commit na branch `main`. O workflow `Build FitPlanner PRO APK` será executado automaticamente. Baixe o artefato `FitPlanner-PRO-debug-APK` na execução concluída.


## Atualização 1.2.0 — Programação personalizada
- Seleção dos dias exatos da semana no Perfil (segunda a domingo).
- Validação para exigir a mesma quantidade de dias escolhida em "Dias por semana".
- Padrões iniciais sugeridos para 2, 3, 4, 5 ou 6 dias, editáveis pelo usuário.
- Agenda com setas para trocar a posição dos treinos entre os dias selecionados.
- Mantém cargas, exercícios e ajustes personalizados ao regenerar a ficha sempre que o exercício continuar no novo plano.
- Android versionCode 3 / versionName 1.2.0.

### Atualizar no GitHub
Envie o conteúdo desta pasta para a raiz do repositório `vgomesd/fitplanner-pro`, substituindo os arquivos. Faça commit na branch `main`. O workflow `Build FitPlanner PRO APK` gera o novo artefato.

**Atenção sobre instalação:** como a compilação usa assinatura de depuração gerada no ambiente de CI, o Android pode não aceitar instalar a nova compilação por cima da anterior. Se aparecer erro de assinatura, não desinstale antes de decidir sobre seus dados locais: desinstalar pode apagar histórico e configurações. A versão atual não tem exportação/importação de backup.


## Atualização 1.3.1 — Backup, medidas e biblioteca ampliada
- Exportação e restauração de backup JSON com perfil, ficha, cargas, histórico e medidas.
- Registro de peso, cintura, peito, braço e coxa.
- Biblioteca com mais de 50 exercícios adicionais, instruções, equipamento e filtros.
- Mantida a chave de dados local para compatibilidade com a versão 1.2.0.
- Android versionCode 4 / versionName 1.3.1.

**Antes de atualizar:** abra a versão atual e exporte um backup. Guarde o arquivo fora do aparelho. Se o Android informar incompatibilidade de assinatura, não desinstale a versão anterior antes de exportar o backup.

### Atualizar no GitHub
Envie o conteúdo desta pasta para a raiz do repositório `vgomesd/fitplanner-pro`, substituindo os arquivos. Faça commit na branch `main`; aguarde o workflow e baixe o artefato `FitPlanner-PRO-debug-APK`.


## Atualização 1.3.1 — Backup, medidas e biblioteca ampliada
- Exportação e restauração de backup JSON com perfil, ficha, cargas, histórico e medidas.
- Registro de peso, cintura, peito, braço e coxa.
- Biblioteca com mais de 50 exercícios adicionais, instruções, equipamento e filtros.
- Mantida a chave de dados local para compatibilidade com a versão 1.2.0.
- Android versionCode 4 / versionName 1.3.1.

**Antes de atualizar:** abra a versão atual e exporte um backup. Guarde o arquivo fora do aparelho. Se o Android informar incompatibilidade de assinatura, não desinstale a versão anterior antes de exportar o backup.

### Atualizar no GitHub
Envie o conteúdo desta pasta para a raiz do repositório `vgomesd/fitplanner-pro`, substituindo os arquivos. Faça commit na branch `main`; aguarde o workflow e baixe o artefato `FitPlanner-PRO-debug-APK`.
