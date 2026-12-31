# Test Client 0.22 для Windows и Android

[Сайт](https://fuzxz.github.io/test-client/) · [Установщик Windows](https://github.com/FuZxZ/test-client/releases/download/v0.22/TestClient-Setup-0.22.exe) · [APK для Android](https://github.com/FuZxZ/test-client/releases/download/v0.22/TestClient-0.22.apk) · [Релизы](https://github.com/FuZxZ/test-client/releases)

В 0.22 появились избранные серверы и две темы, «Ночь» и «Закат». В Android изменено отключение VPN.

Нужна своя подписка VLESS. На сайте показаны демонстрационные серверы. Вводите ссылку в самом приложении.

- **Android 8+ ARM64.** Подключитесь один раз и подтвердите системный запрос VPN. В разделе «Настройки → Соединение» нажмите «Добавить VPN в шторку». Плитку Test Client можно также добавить вручную в редакторе быстрых настроек. Сборка подписана тем же ключом, что и Test Client 0.15 на этом сайте.
- **Windows x64, .NET Framework 4.8+.** Перед установкой закройте старую версию через трей. В настройках вида выберите «Переключать VPN» и назначьте Ctrl + Shift + F8, F9 или F10. По умолчанию сочетание выключено. Установщик без цифровой подписи.

## Обновления из приложения

Если установлена 0.21, обновление доступно в приложении. Более ранние версии обновите вручную. Test Client проверяет стабильные выпуски на GitHub при запуске и затем раз в шесть часов. На Android проверка выполняется, пока открыт интерфейс. Загрузка автоматическая, в том числе по мобильной сети. Перед установкой нужно отключить VPN и подтвердить обновление. Проверка подписи выпуска и SHA-256 файла выполняется внутри клиента. Ручная проверка и отключение доступны в разделе «Обновления Test Client» настроек. В Windows откройте вкладку «Вид».

[Контрольные суммы SHA-256](https://github.com/FuZxZ/test-client/releases/download/v0.22/SHA256SUMS-0.22.txt)

Используются [Xray-core 26.12.22](https://github.com/XTLS/Xray-core/tree/v26.12.22), [Mihomo 1.19.36](https://github.com/MetaCubeX/mihomo/tree/v1.19.36), [hev-socks5-tunnel](https://github.com/heiher/hev-socks5-tunnel), [Sockstun](https://github.com/heiher/sockstun), [флаги FlagCDN](https://flagcdn.com/) и [Manrope](assets/Manrope-LICENSE.txt).
