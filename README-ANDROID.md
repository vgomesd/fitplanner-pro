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
