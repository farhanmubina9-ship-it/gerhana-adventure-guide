import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Brain, CheckCircle, XCircle, Trophy, RefreshCw } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { setQuizScore } from "@/lib/progress";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const QuizSection = () => {
  const questions: Question[] = [
    {
      id: "1",
      question: "Apa yang dimaksud dengan Salat Kusuf?",
      options: [
        "Salat saat gerhana bulan",
        "Salat saat gerhana matahari",
        "Salat saat hujan",
        "Salat saat gempa"
      ],
      correctAnswer: 1,
      explanation: "Kusuf adalah istilah untuk gerhana matahari, sedangkan Khusuf untuk gerhana bulan."
    },
    {
      id: "2",
      question: "Berapa jumlah rakaat dalam Salat Gerhana?",
      options: ["2 rakaat", "3 rakaat", "4 rakaat", "1 rakaat"],
      correctAnswer: 0,
      explanation: "Salat Gerhana dilakukan 2 rakaat, dengan setiap rakaat memiliki 2 rukuk dan 2 sujud."
    },
    {
      id: "3",
      question: "Kapan waktu pelaksanaan Salat Gerhana?",
      options: [
        "Setelah gerhana selesai",
        "Sebelum gerhana dimulai",
        "Saat gerhana berlangsung",
        "Kapan saja dalam sehari"
      ],
      correctAnswer: 2,
      explanation: "Salat Gerhana dilaksanakan sejak awal gerhana hingga gerhana berakhir."
    },
    {
      id: "4",
      question: "Apa hikmah utama dari Salat Gerhana?",
      options: [
        "Mengharapkan hujan",
        "Mengingatkan kekuasaan Allah",
        "Merayakan peristiwa alam",
        "Menolak bala"
      ],
      correctAnswer: 1,
      explanation: "Salat Gerhana mengingatkan kita akan kekuasaan Allah SWT yang mengatur alam semesta."
    },
    {
      id: "5",
      question: "Berapa kali rukuk dalam setiap rakaat Salat Gerhana?",
      options: ["1 kali", "2 kali", "3 kali", "4 kali"],
      correctAnswer: 1,
      explanation: "Salat Gerhana memiliki keunikan yaitu 2 rukuk dalam setiap rakaatnya."
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [quizCompleted, setQuizCompleted] = useState(true);

  useEffect(() => {
    // Check if quiz was already completed
    const savedState = localStorage.getItem('quiz_completed');
    if (savedState === 'true') {
      setQuizCompleted(true);
    } else {
      setQuizCompleted(false);
    }
    
    // Listen untuk reset dari ProgressTracker
    const handleStorageChange = () => {
      const quizCompletedStatus = localStorage.getItem('quiz_completed');
      
      // Jika quiz_completed dihapus dari localStorage, reset quiz
      if (!quizCompletedStatus) {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
        setAnswers(Array(questions.length).fill(null));
        setQuizCompleted(false);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (selectedAnswer === null) {
      toast({
        title: "Pilih Jawaban",
        description: "Silakan pilih jawaban terlebih dahulu",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    setShowResult(true);
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 20);
    }
  };

  const handleContinue = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
      setShowResult(false);
    } else {
      // Skor sudah dihitung di handleNext, jadi langsung gunakan score yang ada
      setQuizCompleted(true);
      localStorage.setItem('quiz_completed', 'true');
      setQuizScore(score);
      // Trigger storage event untuk update komponen lain
      window.dispatchEvent(new Event('storage'));
      toast({
        title: "Quiz Selesai! 🎉",
        description: `Skor akhir kamu: ${score} / 100. Progres & sertifikat diperbarui.`,
        duration: 4000,
      });
    }
  };

  const handleRestart = () => {
    // Reset quiz state
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers(Array(questions.length).fill(null));
    setQuizCompleted(false);
    
    // Reset quiz completion status
    localStorage.removeItem('quiz_completed');
    
    // Reset quiz score in progress (same as ProgressTracker reset)
    const currentProgress = JSON.parse(localStorage.getItem('gerhana_progress_v1') || '{}');
    const resetProgress = {
      ...currentProgress,
      quizScore: 0
    };
    localStorage.setItem('gerhana_progress_v1', JSON.stringify(resetProgress));
    
    // Trigger storage event untuk update komponen lain
    window.dispatchEvent(new Event('storage'));
  };

  if (quizCompleted) {
    const progress = JSON.parse(localStorage.getItem('gerhana_progress_v1') || '{}');
    const finalScore = progress.quizScore || 0;
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-background via-secondary/5 to-background">
        <div className="container mx-auto max-w-2xl">
          <Card className="p-8 text-center shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-card/80">
            <div className="inline-block p-6 rounded-3xl bg-gradient-to-br from-accent/20 to-accent/10 mb-6">
              <Trophy className="w-20 h-20 text-accent" />
            </div>
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Quiz Selesai!
            </h2>
            <div className="mb-6">
              <div className="text-6xl font-bold text-primary mb-2">{finalScore}</div>
              <div className="text-xl text-muted-foreground">dari 100 poin</div>
            </div>

            {finalScore >= 80 ? (
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/30">
                <p className="text-lg font-semibold text-foreground">
                  🌟 Luar Biasa! Kamu menguasai materi dengan sempurna!
                </p>
              </div>
            ) : finalScore >= 60 ? (
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30">
                <p className="text-lg font-semibold text-foreground">
                  👍 Bagus! Terus tingkatkan pemahamanmu!
                </p>
              </div>
            ) : (
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-accent/20 to-accent/10 border border-accent/30">
                <p className="text-lg font-semibold text-foreground">
                  💪 Jangan menyerah! Pelajari lagi materinya dan coba lagi!
                </p>
              </div>
            )}

            <Button
              size="lg"
              onClick={handleRestart}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Coba Lagi
            </Button>
          </Card>
        </div>
      </section>
    );
  }

  const currentQ = questions[currentQuestion];
  const isCorrect = selectedAnswer === currentQ.correctAnswer;

  return (
    <section id="quiz" className="py-20 px-4 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/10 mb-4">
            <Brain className="w-12 h-12 text-secondary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Quiz Interaktif
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            Uji pemahamanmu tentang Salat Gerhana!
          </p>
          <div className="flex justify-center gap-4">
            <Badge variant="outline" className="text-base px-4 py-2">
              Soal {currentQuestion + 1}/{questions.length}
            </Badge>
            <Badge variant="outline" className="text-base px-4 py-2 border-primary/30">
              <Trophy className="w-4 h-4 mr-1 text-accent" />
              Skor: {score}
            </Badge>
          </div>
        </div>

        <Card className="p-8 shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm">
          <h3 className="text-2xl font-bold mb-6 text-foreground">
            {currentQ.question}
          </h3>

          <RadioGroup
            value={selectedAnswer?.toString()}
            onValueChange={(value) => handleAnswerSelect(parseInt(value))}
            className="space-y-4 mb-6"
            disabled={showResult}
          >
            {currentQ.options.map((option, index) => (
              <div
                key={index}
                className={`relative flex items-center space-x-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                  showResult
                    ? index === currentQ.correctAnswer
                      ? 'border-secondary bg-secondary/10'
                      : index === selectedAnswer
                      ? 'border-destructive bg-destructive/10'
                      : 'border-border bg-muted/30'
                    : selectedAnswer === index
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }`}
              >
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label
                  htmlFor={`option-${index}`}
                  className="flex-1 cursor-pointer text-base font-medium"
                >
                  {option}
                </Label>
                {showResult && index === currentQ.correctAnswer && (
                  <CheckCircle className="w-6 h-6 text-secondary" />
                )}
                {showResult && index === selectedAnswer && index !== currentQ.correctAnswer && (
                  <XCircle className="w-6 h-6 text-destructive" />
                )}
              </div>
            ))}
          </RadioGroup>

          {showResult && (
            <div
              className={`p-6 rounded-xl mb-6 border-2 animate-in fade-in slide-in-from-bottom-4 duration-500 ${
                isCorrect
                  ? 'bg-gradient-to-r from-secondary/20 to-secondary/10 border-secondary/30'
                  : 'bg-gradient-to-r from-accent/20 to-accent/10 border-accent/30'
              }`}
            >
              <div className="flex items-start gap-3 mb-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                )}
                <div>
                  <p className="font-bold text-lg text-foreground mb-2">
                    {isCorrect ? "Benar! 🎉" : "Kurang Tepat 📚"}
                  </p>
                  <p className="text-muted-foreground">{currentQ.explanation}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            {!showResult ? (
              <Button
                size="lg"
                onClick={handleNext}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                Cek Jawaban
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={handleContinue}
                className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70"
              >
                {currentQuestion < questions.length - 1 ? "Soal Berikutnya" : "Lihat Hasil"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default QuizSection;
