江湖有你 V5 - 在线留言版本

1. 在 Supabase Edge Functions > submit-message > Code 中替换 index.ts 为 SUPABASE_FUNCTION_index.ts 的内容，重新部署。
2. 保持函数 Verify JWT with legacy secret 为 OFF。
3. 把 index.html、style.css、script.js、images/ 上传/更新到 GitHub 仓库根目录。不要把 SUPABASE_FUNCTION_index.ts 放到网站根目录部署。
4. Render 自动重新部署后，打开网页测试留言。

注意：没有防刷屏；访客可匿名提交。留言可在 Supabase Table Editor 中手动删除。数据库可能暂停，请及时备份。
