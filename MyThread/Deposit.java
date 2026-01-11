package MyThread;

public class Deposit implements Runnable {
	private DepositsAndWithdrawals bank;

	public Deposit(DepositsAndWithdrawals bank) {
		this.bank = bank;
	}

	@Override
	public void run() {
		for (int i = 0; i < 5; i++) {
			int x = (int) (Math.random() * 200 + 1);
			bank.deposit(x);
			try {
				Thread.sleep(80);
			} catch (InterruptedException e) {

				e.printStackTrace();
			}
		}
	}

}
