import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, BookOpen, Award, Settings, Bell, CreditCard } from 'lucide-react';

export function Account() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Hồ sơ', icon: User },
    { id: 'courses', label: 'Khóa học', icon: BookOpen },
    { id: 'certificates', label: 'Chứng chỉ', icon: Award },
    { id: 'settings', label: 'Cài đặt', icon: Settings },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Tài Khoản</h1>
          <p className="text-muted-foreground">Quản lý thông tin và cài đặt tài khoản</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">JD</span>
                </div>
                <h3 className="font-semibold mb-1">John Doe</h3>
                <p className="text-sm text-muted-foreground">john@example.com</p>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="bg-card border border-border rounded-xl p-6">
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Thông tin cá nhân</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Họ và tên</label>
                        <input
                          type="text"
                          defaultValue="John Doe"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="john@example.com"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Số điện thoại</label>
                        <input
                          type="tel"
                          defaultValue="+84 123 456 789"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Giới thiệu</label>
                        <textarea
                          rows={4}
                          defaultValue="Tôi là một lập trình viên đam mê học hỏi công nghệ mới."
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                      </div>
                      <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                        Lưu thay đổi
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'courses' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Khóa học đã đăng ký</h2>
                  <div className="grid gap-4">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="flex items-center space-x-4 p-4 border border-border rounded-lg hover:border-primary/50 transition-all"
                      >
                        <div className="w-20 h-14 bg-primary/10 rounded flex-shrink-0" />
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">React & TypeScript</h3>
                          <p className="text-sm text-muted-foreground">Tiến độ: 75%</p>
                        </div>
                        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                          Tiếp tục
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'certificates' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Chứng chỉ</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[1, 2].map((item) => (
                      <div
                        key={item}
                        className="p-6 border-2 border-primary/20 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5"
                      >
                        <Award className="w-12 h-12 text-primary mb-4" />
                        <h3 className="font-semibold mb-2">React & TypeScript</h3>
                        <p className="text-sm text-muted-foreground mb-4">Hoàn thành: 15/01/2026</p>
                        <button className="text-primary hover:underline text-sm">Tải xuống PDF</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Cài đặt</h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Bell className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Thông báo Email</p>
                            <p className="text-sm text-muted-foreground">Nhận thông báo qua email</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Lock className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Đổi mật khẩu</p>
                            <p className="text-sm text-muted-foreground">Cập nhật mật khẩu của bạn</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                          Thay đổi
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Phương thức thanh toán</p>
                            <p className="text-sm text-muted-foreground">Quản lý thẻ và thanh toán</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                          Quản lý
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
