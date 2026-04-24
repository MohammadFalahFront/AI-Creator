const bubbles = document.querySelector(".bubbles");
const pages_main = document.querySelector(".pages-main ul");
const pages_aside = document.querySelector(".pages-aside");
const userInput = document.getElementById("user-input").value;
const sendtn = document.getElementById("send-button");

for (let i = 0; i < 40; i++) {
  let span = document.createElement("span");
  if (i % 2 == 0) {
    span.className = "R";
  }
  span.style.left = "50%";
  let num = Math.random();
  span.style = `--i:${10 * num};`;
  bubbles.appendChild(span);
}

for (let i = 0; i < 40; i++) {
  let span = document.createElement("span");
  if (i % 2 == 0) {
    span.className = "R";
  }
  let num = Math.random();
  span.style = `--i:${10 * num};`;
  bubbles.appendChild(span);
}

let pages = false;
pages_aside.onclick = () => {
  pages = !pages;
  if (pages) {
    pages_main.style.left = "2rem";
  } else {
    pages_main.style.left = "-12rem";
  }
};

// Api fun
document.addEventListener('DOMContentLoaded', function() {
  const chatBox = document.getElementById('reply');
  const userInput = document.getElementById('user-input');
  const sendBtn = document.getElementById('send-button');
  
  // إضافة رسالة إلى الدردشة
  function addMessage(content, isUser) {
      const messageDiv = document.createElement('div');
      messageDiv.classList.add('message');
      messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
      messageDiv.textContent = content;
      chatBox.appendChild(messageDiv);
      chatBox.scrollTop = chatBox.scrollHeight;
  }
  
  // عرض مؤشر الكتابة
  function showTypingIndicator() {
      const typingDiv = document.createElement('div');
      typingDiv.classList.add('typing-indicator');
      typingDiv.id = 'typing-indicator';
      
      for (let i = 0; i < 3; i++) {
          const dot = document.createElement('div');
          dot.classList.add('typing-dot');
          typingDiv.appendChild(dot);
      }
      
      chatBox.appendChild(typingDiv);
      chatBox.scrollTop = chatBox.scrollHeight;
  }
  
  // إخفاء مؤشر الكتابة
  function hideTypingIndicator() {
      const typingIndicator = document.getElementById('typing-indicator');
      if (typingIndicator) {
          typingIndicator.remove();
      }
  }
  
  // التواصل مع DeepSeek API
  async function getAIResponse(prompt) {
      const API_KEY = 'api sk-690480e800dd4b4bb2fd139a0c368312'; // استبدل بمفتاح API الخاص بك
      const API_URL = 'https://api.deepseek.com/v1/chat/completions';
      
      try {
          const response = await fetch(API_URL, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${API_KEY}`
              },
              body: JSON.stringify({
                  model: 'deepseek-chat',
                  messages: [{ role: 'user', content: prompt }],
                  temperature: 0.7,
                  max_tokens: 1000
              })
          });
          
          if (!response.ok) {
              throw new Error(`خطأ في الشبكة: ${response.status}`);
          }
          
          const data = await response.json();
          return data.choices[0].message.content;
      } catch (error) {
          console.error('Error:', error);
          return 'عذرًا، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى.';
      }
  }
  
  // معالجة إرسال الرسالة
  async function handleSendMessage() {
      const message = userInput.value.trim();
      if (!message) return;
      
      // إضافة رسالة المستخدم
      addMessage(message, true);
      userInput.value = '';
      
      // عرض مؤشر الكتابة
      showTypingIndicator();
      
      // الحصول على الرد من الذكاء الاصطناعي
      try {
          const aiResponse = await getAIResponse(message);
          hideTypingIndicator();
          addMessage(aiResponse, false);
      } catch (error) {
          hideTypingIndicator();
          addMessage('حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.', false);
      }
  }
  
  // أحداث المستخدم
  sendBtn.addEventListener('click', handleSendMessage);
  
  userInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
          handleSendMessage();
      }
  });
  
  // رسالة ترحيبية
  setTimeout(() => {
      addMessage('مرحبًا! أنا DeepSeek AI، كيف يمكنني مساعدتك اليوم؟', false);
  }, 500);
});