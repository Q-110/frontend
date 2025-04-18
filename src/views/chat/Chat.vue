<template>
  <div class="chat-container">
    <el-container>
      <el-main class="chat-main">
        <el-container>
          <!-- 左侧聊天区域 -->
          <el-main class="chat-area">
            <div v-for="(message, index) in messages" :key="index" class="message-bubble"
              :class="{ 'user-message': message.role === 'user', 'bot-message': message.role === 'bot' }">
              <template v-if="message.role === 'bot'">
                <div v-if="message.content.includes('<think>')">
                  <div v-if="isTyping && currentTypingIndex === index">
                    {{ extractThinkContent(message.content) }}
                  </div>
                  <div v-else-if="isThinkingComplete(message.content)" class="bot-response">
                    <div class="think-block">
                      <i class="think-content">{{ extractThinkContent(message.content) }}</i>
                    </div>
                    <div class="final-answer markdown-body" v-html="renderMarkdown(extractActualResponse(message.content))"></div>
                  </div>
                </div>
                <div v-else class="markdown-body" v-html="renderMarkdown(message.content)"></div>
              </template>
              <template v-else>
                <p>{{ message.content }}</p>
              </template>
            </div>
            <div ref="messagesEnd" />
          </el-main>

          <!-- 右侧聊天记录 -->
          <el-aside width="300px" class="chat-history">
            <div class="history-header">
              <h3>聊天记录</h3>
              <div class="history-actions">
                <el-button type="primary" size="small" @click="startNewChat">
                  <el-icon>
                    <Plus />
                  </el-icon> 新对话
                </el-button>
                <el-button type="text" @click="clearHistory" size="small">清空记录</el-button>
              </div>
            </div>
            <div class="history-list">
              <div v-for="(chat, index) in chatHistory" :key="index" class="history-item"
                :class="{ 'active': currentChatId === chat.id }">
                <div class="history-content" @click="loadChat(chat)">
                  <div class="history-title">{{ chat.title || '未命名对话' }}</div>
                  <div class="history-time">{{ formatTime(chat.time) }}</div>
                </div>
                <el-button class="delete-btn" type="danger" size="small" :icon="Delete" circle
                  @click.stop="deleteChat(chat.id)" v-if="currentChatId === chat.id || isHoveringItem === chat.id"
                  @mouseenter="isHoveringItem = chat.id" @mouseleave="isHoveringItem = null" />
              </div>
            </div>
          </el-aside>
        </el-container>
      </el-main>
      <el-footer class="chat-footer">
        <el-input v-model="inputMessage" @keyup.enter="sendMessage" placeholder="请输入消息..."></el-input>
        <el-button :type="isTyping || isPending ? 'warning' : 'primary'" @click="handleButtonClick">
          <template #icon>
            <el-icon>
              <component :is="isTyping || isPending ? VideoPlay : Position" />
            </el-icon>
          </template>
          {{ isTyping || isPending ? '暂停' : '发送' }}
        </el-button>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
  import { ref, onMounted, nextTick, watch } from 'vue';
  import axios from 'axios';
  import { marked } from 'marked';
  import { Plus, Delete, VideoPlay, Position } from '@element-plus/icons-vue';
  import { ElMessageBox, ElMessage } from 'element-plus';
  import 'github-markdown-css/github-markdown.css';

  export default {
    components: {
      Plus,
      Delete,
      VideoPlay,
      Position,
    },
    setup() {
      const messages = ref([]);
      const inputMessage = ref('');
      const messagesEnd = ref(null);
      const isTyping = ref(false);
      const isPending = ref(false);
      const chatHistory = ref([]);
      const currentChatId = ref(null);
      const isHoveringItem = ref(null);
      const shouldPause = ref(false);
      const currentTypingText = ref('');
      const currentTypingIndex = ref(-1);
      const abortController = ref(null);

      // 从localStorage加载聊天记录
      const loadChatHistory = () => {
        const history = localStorage.getItem('chatHistory');
        if (history) {
          chatHistory.value = JSON.parse(history);
        }
      };

      // 保存聊天记录到localStorage
      const saveChatHistory = () => {
        try {
          localStorage.setItem('chatHistory', JSON.stringify(chatHistory.value));
        } catch (error) {
          console.error('保存聊天记录失败:', error);
          // 如果存储空间不足，可以清理旧的记录
          if (error.name === 'QuotaExceededError') {
            // 只保留最新的10条记录
            chatHistory.value = chatHistory.value.slice(0, 10);
            localStorage.setItem('chatHistory', JSON.stringify(chatHistory.value));
          }
        }
      };

      // 创建新的聊天记录
      const createNewChat = () => {
        const chat = {
          id: Date.now(),
          title: '新对话',
          messages: [],
          time: new Date().toISOString()
        };
        chatHistory.value.unshift(chat);
        currentChatId.value = chat.id;
        messages.value = [];
        saveChatHistory();
      };

      // 加载指定的聊天记录
      const loadChat = (chat) => {
        currentChatId.value = chat.id;
        messages.value = [...chat.messages];
      };

      // 更新当前聊天记录
      const updateCurrentChat = () => {
        if (currentChatId.value) {
          const index = chatHistory.value.findIndex(chat => chat.id === currentChatId.value);
          if (index !== -1) {
            // 深拷贝消息数组，确保完整保存
            chatHistory.value[index].messages = JSON.parse(JSON.stringify(messages.value));
            chatHistory.value[index].time = new Date().toISOString();

            // 如果是新对话，使用第一条用户消息作为标题
            if (messages.value.length > 0 && messages.value[0].role === 'user') {
              const title = messages.value[0].content;
              chatHistory.value[index].title = title.length > 20 ? title.slice(0, 20) + '...' : title;
            }

            // 立即保存到 localStorage
            saveChatHistory();

            // 强制更新视图
            chatHistory.value = [...chatHistory.value];
          }
        }
      };

      // 清空聊天记录
      const clearHistory = () => {
        if (confirm('确定要清空所有聊天记录吗？')) {
          chatHistory.value = [];
          messages.value = [];
          currentChatId.value = null;
          localStorage.removeItem('chatHistory');
        }
      };

      // 格式化时间
      const formatTime = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleString('zh-CN', {
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        });
      };

      // 监听消息变化，更新聊天记录
      watch(messages, () => {
        nextTick(() => {
          scrollToBottom();
          updateCurrentChat();
        });
      });

      // 在组件挂载时加载聊天记录
      onMounted(() => {
        loadChatHistory();
        if (chatHistory.value.length === 0) {
          createNewChat();
        } else {
          loadChat(chatHistory.value[0]);
        }
      });

      // 处理按钮点击
      const handleButtonClick = () => {
        if (isTyping.value || isPending.value) {
          pauseOrCancel();
        } else {
          sendMessage();
        }
      };

      // 暂停或取消
      const pauseOrCancel = () => {
        if (isPending.value) {
          // 取消请求
          if (abortController.value) {
            abortController.value.abort();
            abortController.value = null;
          }
          isPending.value = false;
          // 移除最后的等待消息
          if (messages.value.length > 0 && messages.value[messages.value.length - 1].role === 'bot' 
              && messages.value[messages.value.length - 1].content === '') {
            messages.value.pop();
          }
          ElMessage.info('已取消请求');
        } else if (isTyping.value) {
          // 暂停打字效果
          pauseTyping();
          ElMessage.info('已暂停输出');
        }
      };

      // 暂停打字效果
      const pauseTyping = () => {
        shouldPause.value = true;
        isTyping.value = false;
        // 立即完成剩余的文本
        if (currentTypingIndex.value !== -1 && currentTypingText.value) {
          messages.value[currentTypingIndex.value].content = currentTypingText.value;
          currentTypingIndex.value = -1;
          currentTypingText.value = '';
          updateCurrentChat();
        }
      };

      // 改进打字机效果
      const typewriterEffect = async (text, messageIndex) => {
        isTyping.value = true;
        shouldPause.value = false;
        currentTypingText.value = text;
        currentTypingIndex.value = messageIndex;
        let displayText = '';
        const chars = text.split('');

        // 如果包含思考内容，先完整显示思考部分
        if (text.includes('<think>')) {
          const thinkMatch = text.match(/<think>([\s\S]*?)<\/think>/);
          if (thinkMatch) {
            displayText = `<think>${thinkMatch[1]}</think>`;
            messages.value[messageIndex].content = displayText;
            await nextTick();
            scrollToBottom();
            await new Promise(resolve => setTimeout(resolve, 500)); // 暂停一下，让用户能看到思考内容
          }
        }

        // 继续显示剩余内容
        const remainingText = text.replace(/<think>[\s\S]*?<\/think>/, '').trim();
        const remainingChars = remainingText.split('');
        
        for (let char of remainingChars) {
          if (shouldPause.value) {
            break;
          }
          displayText = text.includes('<think>') ? 
            `<think>${extractThinkContent(text)}</think>${displayText}${char}` :
            displayText + char;
          messages.value[messageIndex].content = displayText;
          await nextTick();
          scrollToBottom();
          await new Promise(resolve => setTimeout(resolve, 15));
        }

        isTyping.value = false;
        shouldPause.value = false;
        currentTypingText.value = '';
        currentTypingIndex.value = -1;
        await nextTick();
        scrollToBottom();
        updateCurrentChat();
      };

      const sendMessage = async () => {
        if (!inputMessage.value.trim()) return;

        // 如果正在打字或等待中，不允许发送新消息
        if (isTyping.value || isPending.value) return;

        // 如果没有当前聊天，创建新的
        if (!currentChatId.value) {
          createNewChat();
        }

        messages.value.push({ role: 'user', content: inputMessage.value });
        const userMessage = inputMessage.value;
        inputMessage.value = '';

        messages.value.push({ role: 'bot', content: '' });
        let botMessageIndex = messages.value.length - 1;

        // 创建新的 AbortController
        abortController.value = new AbortController();
        isPending.value = true;

        try {
          const response = await fetch('http://127.0.0.1:8080/api/chat', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'text/event-stream'
            },
            body: JSON.stringify({ message: userMessage }),
            signal: abortController.value.signal
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let accumulatedContent = '';

          while (true) {
            if (!isPending.value) {
              reader.cancel();
              break;
            }

            const { value, done } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            accumulatedContent += chunk;

            // 更新消息内容
            messages.value[botMessageIndex].content = accumulatedContent;
            await nextTick();
            scrollToBottom();
            await new Promise(resolve => setTimeout(resolve, 20)); // 控制显示速度
          }

          // 确保最后一块内容被完整显示
          if (accumulatedContent) {
            messages.value[botMessageIndex].content = accumulatedContent;
            await nextTick();
            scrollToBottom();
          }

          isPending.value = false;
          abortController.value = null;
          updateCurrentChat();

        } catch (error) {
          if (error.name === 'AbortError') {
            console.log('Request was cancelled');
          } else {
            console.error('Error fetching chat response:', error);
            messages.value[botMessageIndex].content = '抱歉，出错了。';
            ElMessage.error('请求出错');
          }
          isPending.value = false;
          abortController.value = null;
          updateCurrentChat();
        }
      };

      const scrollToBottom = () => {
        if (messagesEnd.value) {
          const chatMain = document.querySelector('.chat-main');
          if (chatMain) {
            const isAtBottom = chatMain.scrollHeight - chatMain.scrollTop - chatMain.clientHeight < 100;
            if (isAtBottom || isTyping.value) {  // 如果在底部或正在打字，才自动滚动
              messagesEnd.value.scrollIntoView({ behavior: isTyping.value ? "auto" : "smooth" });
            }
          }
        }
      };

      const renderMarkdown = (content) => {
        try {
          return marked(content, {
            breaks: true,  // 允许换行
            gfm: true     // 启用GitHub风格的Markdown
          });
        } catch (error) {
          console.error('Markdown rendering error:', error);
          return content;
        }
      };

      const extractThinkContent = (content) => {
        const thinkMatch = content.match(/<think>([\s\S]*?)<\/think>/);
        return thinkMatch ? thinkMatch[1].trim() : '';
      };

      const extractActualResponse = (content) => {
        return content.replace(/<think>[\s\S]*?<\/think>/, '').trim();
      };

      const isThinkingComplete = (content) => {
        // 如果包含实际响应内容，说明思考已完成
        const actualResponse = extractActualResponse(content);
        return actualResponse.length > 0;
      };

      // 开始新对话
      const startNewChat = () => {
        createNewChat();
        inputMessage.value = ''; // 清空输入框
        nextTick(() => {
          // 聚焦到输入框
          const input = document.querySelector('.chat-footer .el-input__inner');
          if (input) {
            input.focus();
          }
        });
      };

      // 删除单个聊天记录
      const deleteChat = async (chatId) => {
        if (await showDeleteConfirm()) {
          const index = chatHistory.value.findIndex(chat => chat.id === chatId);
          if (index !== -1) {
            chatHistory.value.splice(index, 1);
            saveChatHistory();

            // 如果删除的是当前聊天，切换到最新的聊天或创建新的
            if (currentChatId.value === chatId) {
              if (chatHistory.value.length > 0) {
                loadChat(chatHistory.value[0]);
              } else {
                startNewChat();
              }
            }
          }
        }
      };

      // 显示删除确认对话框
      const showDeleteConfirm = () => {
        return new Promise((resolve) => {
          ElMessageBox.confirm(
            '确定要删除这条对话记录吗？',
            '删除确认',
            {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning',
            }
          )
            .then(() => resolve(true))
            .catch(() => resolve(false));
        });
      };

      return {
        messages,
        inputMessage,
        sendMessage,
        messagesEnd,
        extractThinkContent,
        extractActualResponse,
        renderMarkdown,
        chatHistory,
        currentChatId,
        loadChat,
        clearHistory,
        formatTime,
        startNewChat,
        Delete,
        deleteChat,
        isHoveringItem,
        isTyping,
        isPending,
        handleButtonClick,
        VideoPlay,
        Position,
        isThinkingComplete,
      };
    },
  };
</script>

<style scoped>
  .chat-container {
    height: 80vh;
    display: flex;
    flex-direction: column;
  }

  .chat-main {
    flex-grow: 1;
    overflow: hidden;
    padding: 0;
  }

  .chat-area {
    flex-grow: 1;
    overflow-y: auto;
    padding: 20px;
  }

  .chat-history {
    border-left: 1px solid #eee;
    background-color: #f9f9f9;
    overflow-y: auto;
  }

  .history-header {
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-bottom: 1px solid #eee;
  }

  .history-header h3 {
    margin: 0;
    font-size: 16px;
  }

  .history-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }

  .history-actions .el-button {
    font-size: 12px;
  }

  .history-actions .el-button [class*="el-icon"] {
    margin-right: 4px;
  }

  .history-list {
    padding: 10px;
  }

  .history-item {
    padding: 10px;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 8px;
    background-color: #fff;
    transition: all 0.3s ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
  }

  .history-content {
    flex: 1;
    min-width: 0;
    margin-right: 8px;
  }

  .history-item:hover {
    background-color: #f0f0f0;
  }

  .history-item.active {
    background-color: #ecf5ff;
    border-left: 3px solid #409eff;
  }

  .history-title {
    font-size: 14px;
    margin-bottom: 4px;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .history-time {
    font-size: 12px;
    color: #999;
  }

  .delete-btn {
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .history-item:hover .delete-btn,
  .history-item.active .delete-btn {
    opacity: 1;
  }

  .chat-footer {
    padding: 10px;
    display: flex;
    align-items: center;
    border-top: 1px solid #eee;
  }

  .el-input {
    flex-grow: 1;
    margin-right: 10px;
  }

  .chat-footer .el-button {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .chat-footer .el-button .el-icon {
    margin-right: 4px;
  }

  .message-bubble {
    margin-bottom: 10px;
    padding: 10px;
    border-radius: 5px;
    max-width: 70%;
    white-space: pre-wrap;
  }

  .user-message {
    background-color: #DCF8C6;
    align-self: flex-end;
  }

  .bot-message {
    background-color: #f0f0f0;
    align-self: flex-start;
  }

  .bot-response {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .think-block {
    background-color: #f8f9fa;
    border-radius: 8px;
    padding: 12px 16px;
    margin: 4px 0;
  }

  .think-content {
    color: #666;
    font-style: italic;
    font-size: 14px;
    line-height: 1.5;
  }

  .final-answer {
    font-size: 16px;
    line-height: 1.6;
    color: #333;
  }

  :deep(.markdown-body) {
    background-color: transparent !important;
    font-size: 14px;
    line-height: 1.2 !important;
  }

  :deep(.markdown-body p),
  :deep(.markdown-body h1),
  :deep(.markdown-body h2),
  :deep(.markdown-body h3),
  :deep(.markdown-body h4),
  :deep(.markdown-body h5),
  :deep(.markdown-body h6),
  :deep(.markdown-body ul),
  :deep(.markdown-body ol),
  :deep(.markdown-body li),
  :deep(.markdown-body pre),
  :deep(.markdown-body blockquote),
  :deep(.markdown-body table) {
    margin: 0 !important;
    padding: 0 !important;
  }

  :deep(.markdown-body ul),
  :deep(.markdown-body ol) {
    padding-left: 1em !important;
  }

  :deep(.markdown-body pre) {
    padding: 4px !important;
  }

  :deep(.markdown-body code) {
    background-color: #f6f8fa;
    border-radius: 3px;
    padding: 0.1em 0.2em;
    margin: 0 !important;
    font-family: SFMono-Regular, Consolas, Liberation Mono, Menlo, monospace;
  }

  .dark {
    .chat-container {
      background-color: var(--el-bg-color);
    }

    .chat-history {
      border-left: 1px solid var(--el-border-color-lighter);
      background-color: var(--el-bg-color-overlay);
    }

    .history-header {
      border-bottom: 1px solid var(--el-border-color-lighter);
    }

    .history-header h3 {
      color: var(--el-text-color-primary);
    }

    .history-item {
      background-color: var(--el-bg-color);
      border: 1px solid var(--el-border-color-lighter);
    }

    .history-item:hover {
      background-color: var(--el-color-primary-light-9);
    }

    .history-item.active {
      background-color: var(--el-color-primary-light-8);
      border-left: 3px solid var(--el-color-primary);
    }

    .history-title {
      color: var(--el-text-color-primary);
    }

    .history-time {
      color: var(--el-text-color-secondary);
    }

    .chat-footer {
      border-top: 1px solid var(--el-border-color-lighter);
      background-color: var(--el-bg-color);
    }

    .message-bubble {
      color: var(--el-text-color-primary);
    }

    .user-message {
      background-color: var(--el-color-primary-light-9);
    }

    .bot-message {
      background-color: var(--el-bg-color-overlay);
    }

    .think-block {
      background-color: var(--el-bg-color-darker);
    }

    .think-content {
      color: #a8a8a8;
    }

    .final-answer {
      color: var(--el-text-color-primary);
    }

    :deep(.markdown-body) {
      color: var(--el-text-color-primary) !important;
    }

    :deep(.markdown-body pre) {
      background-color: var(--el-bg-color-overlay) !important;
      border: 1px solid var(--el-border-color-lighter);
    }

    :deep(.markdown-body code) {
      background-color: var(--el-bg-color-overlay) !important;
      color: var(--el-text-color-primary) !important;
    }
  }
</style>