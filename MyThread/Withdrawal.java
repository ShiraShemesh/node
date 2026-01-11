package MyThread;

public class Withdrawal implements Runnable {
	// משיכה
	private DepositsAndWithdrawals bank;

	public Withdrawal(DepositsAndWithdrawals bank) {
		this.bank = bank;
	}

	@Override
	public void run() {
		for (int i = 0; i < 5; i++) {
			int x = (int) (Math.random() * 300 + 100);
			bank.withdrawal(x);
			try {
				Thread.sleep(50);
			} catch (InterruptedException e) {

				e.printStackTrace();
			}
		}

	}

}
