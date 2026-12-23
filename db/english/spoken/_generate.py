import json
import os
import sys

ROOT = os.path.dirname(__file__)
SLUGS = {
    'S2-03':'at-the-office','S2-04':'shopping','S2-05':'travelling','S2-06':'directions',
    'S2-07':'phone-calls','S3-01':'thinking-in-english','S3-02':'follow-up-questions',
    'S3-03':'describing-people-places','S3-04':'past-experiences','S3-05':'giving-opinions',
    'S4-01':'group-discussion','S4-02':'job-interview','S4-03':'formal-conversations',
    'S4-04':'explaining-an-idea','S4-05':'agreeing-disagreeing','S4-06':'unfamiliar-topic'
}

def build(d):
    q = lambda en, bn: {'en': en, 'bn': bn}
    pairs = [
        ('A', d['intro'], d['introb']),
        ('B', 'Good morning. Of course. What would you like to know?', 'সুপ্রভাত। অবশ্যই। তুমি কী জানতে চাও?'),
        ('A', d['need'], d['needb']),
        ('B', 'Could you tell me a little more about the situation?', 'পরিস্থিতি সম্পর্কে আরেকটু বলবে?'),
        ('A', d['detail'], d['detailb']),
        ('B', d['response'], d['responseb']),
        ('A', d['follow'], d['followb']),
        ('B', d['answer'], d['answerb']),
        ('A', d['action'], d['actionb']),
        ('B', 'That sounds like a sensible next step. Let me know if you need anything else.', 'এটি যুক্তিসংগত পরবর্তী পদক্ষেপ। আর কিছু দরকার হলে আমাকে জানিও।'),
        ('A', 'Thank you for taking the time to help me.', 'আমাকে সাহায্য করার জন্য সময় দেওয়ায় ধন্যবাদ।'),
        ('B', 'You’re welcome. I hope it goes well.', 'স্বাগতম। আশা করি ভালো হবে।')
    ]
    expressions = [
        ('Could you help me with …?', '… বিষয়ে আমাকে সাহায্য করবেন?', 'কোনো বিষয় নিয়ে ভদ্রভাবে সাহায্য চাইতে।'),
        ('I’m trying to …', 'আমি … করার চেষ্টা করছি।', 'নিজের উদ্দেশ্য বা চলমান কাজ জানাতে।'),
        ('Could you tell me a little more?', 'আরেকটু বলবেন?', 'কোনো বিষয়ে বিস্তারিত জানতে।'),
        ('What would you recommend?', 'আপনি কী পরামর্শ দেবেন?', 'বিকল্প বা পরামর্শ চাইতে।'),
        ('Could you clarify …?', '… বিষয়টি স্পষ্ট করবেন?', 'কথার কোনো অংশ পরিষ্কার না হলে।'),
        ('Let me make sure I understood.', 'আমি ঠিক বুঝেছি কি না নিশ্চিত হই।', 'শোনা তথ্য নিজের ভাষায় যাচাই করার আগে।'),
        ('That sounds like a sensible next step.', 'এটি যুক্তিসংগত পরবর্তী পদক্ষেপ মনে হচ্ছে।', 'কোনো উপযোগী পরিকল্পনায় সাড়া দিতে।'),
        ('Thank you for taking the time to help me.', 'আমাকে সাহায্য করার জন্য সময় দেওয়ায় ধন্যবাদ।', 'সাহায্য বা সময় দেওয়ার জন্য কৃতজ্ঞতা জানাতে।'),
        (d['need'], d['needb'], 'এই পরিস্থিতিতে নিজের প্রয়োজন স্পষ্টভাবে জানাতে।'),
        (d['follow'], d['followb'], 'পরের দরকারি তথ্যটি ভদ্রভাবে জানতে।')
    ]
    pronunciation = [
        ('Could you …?', 'কুড্‌ ইউ …?', 'কথা জুড়ে গেলেও could ও you স্পষ্টভাবে বলো।'),
        ('Would you mind …?', 'উড্‌ ইউ মাইন্ড …?', 'প্রশ্নে mind-এর ধ্বনি ও শেষের d পরিষ্কার রাখো।'),
        ('recommend', 'রেকমেন্ড', 'জোর দ্বিতীয় অংশে: re-com-MEND; শেষে d ধ্বনি বলো।'),
        ('available', 'অ্যাভেইলেবল', 'জোর দ্বিতীয় অংশে: a-VAIL-able; তিনটি অংশ আলাদা করে অনুশীলন করো।')
    ]
    mistakes = [
        ('I am agree with you.', 'I agree with you.', 'Agree নিজেই ক্রিয়া; এর আগে am বসে না।'),
        ('Could you explain me the plan?', 'Could you explain the plan to me?', 'Explain-এর পরে বিষয়টি, তারপর to me বসে।'),
        ('I didn’t went there.', 'I didn’t go there.', 'Didn’t-এর পরে ক্রিয়ার মূল রূপ go ব্যবহার করো।'),
        ('Can you repeat again?', 'Could you repeat that, please?', 'Repeat মানেই আবার বলা; আবার again যোগ কোরো না।'),
        ('I have a doubt about this.', 'I have a question about this.', 'কোনো বিষয় জানতে চাইলে স্বাভাবিকভাবে question বলো; doubt মানে সন্দেহও হতে পারে。')
    ]
    roleplay = {
        'setting_bn': d['situation'], 'you_bn': 'তুমি — কথোপকথনে নিজের কথা বলছ', 'start': 'r1',
        'nodes': {
            'r1': {'say': q('Hello. What can I help you with?', 'হ্যালো। কীভাবে সাহায্য করতে পারি?'), 'options': [
                {'en': d['need'], 'ok': True, 'next': 'r2'},
                {'en': 'Help me now.', 'ok': False, 'why_bn': 'এভাবে আদেশের মতো শোনায়; নিজের প্রয়োজন ভদ্রভাবে ও সম্পূর্ণ বাক্যে বলো।'}]},
            'r2': {'say': q('Could you tell me a little more?', 'আরেকটু বলবে?'), 'options': [
                {'en': d['detail'], 'ok': True, 'next': 'r3'},
                {'en': 'I not know explain.', 'ok': False, 'why_bn': 'বাক্যে কর্তা ও সঠিক ক্রিয়া দরকার; I’m not sure বা I don’t know দিয়ে শুরু করো।'}]},
            'r3': {'say': q('I see. Here is one helpful option.', 'বুঝলাম। একটি উপযোগী উপায় বলছি।'), 'options': [
                {'en': d['follow'], 'ok': True, 'next': 'r4'},
                {'en': 'Explain me this.', 'ok': False, 'why_bn': 'ভদ্র অনুরোধে Could you বলো; explain-এর পরে বিষয়, তারপর to me বসে।'}]},
            'r4': {'say': q(d['answer'], 'এই তথ্যটি জেনে নাও।'), 'options': [
                {'en': d['action'], 'ok': True, 'next': 'r5'},
                {'en': 'When I should do it?', 'ok': False, 'why_bn': 'পরোক্ষ প্রশ্নে কর্তার আগে should বসে না; বলো: When should I do it?'}]},
            'r5': {'say': q('You’re welcome. I hope it goes well.', 'স্বাগতম। আশা করি ভালো হবে।'), 'end': True}
        }
    }
    targets = [
        ('ভদ্রভাবে কথোপকথন শুরু করে বলো: ' + d['intro'], d['intro'],
         [d['intro'].replace('Could I ask you about', 'May I ask you about'), d['intro'].replace('Good morning.', 'Hello,')]),
        ('তোমার উদ্দেশ্য জানাও: ' + d['need'], d['need'],
         [d['need'].replace('I’m trying to', 'I want to'), d['need'].replace('I’m', 'I am')]),
        ('পরিস্থিতির বিস্তারিত বলো: ' + d['detail'], d['detail'],
         [d['detail'].replace('I’m', 'I am'), d['detail'].replace('I’ve', 'I have')]),
        ('পরের তথ্যটি ভদ্রভাবে জানতে চাও: ' + d['follow'], d['follow'],
         [d['follow'].replace('Could you', 'Can you'), d['follow'].replace('Could you', 'Would you')]),
        ('তোমার পরবর্তী পদক্ষেপ জানাও: ' + d['action'], d['action'],
         [d['action'].replace('I’ll', 'I will'), d['action'].replace('I’ll', 'I am going to')]),
        ('সাহায্যের জন্য ধন্যবাদ জানাও।', 'Thank you for taking the time to help me.',
         ['Thank you for your help.', 'Thanks for taking the time to help me.', 'Thank you for helping me.'])
    ]
    practice = []
    for i, (prompt, target, alternatives) in enumerate(targets, 1):
        practice.append({'id': f"{d['id']}-t{i:02d}", 'prompt_bn': prompt,
                         'accept': list(dict.fromkeys([target] + alternatives))})
    return {
        'id': d['id'], 'level': d['id'][:2], 'status': 'PUBLISHED',
        'review': {'by': 'Owner', 'at': '2026-12-18', 'notes': 'Published at owner request.'},
        'title': {'en': d['title'], 'bn': d['title_bn']}, 'minutes': 18,
        'goal_bn': d['goal'], 'situation_bn': d['situation'],
        'speakers': {'A': {'name': d['aname'], 'role_bn': d['arole']},
                     'B': {'name': d['bname'], 'role_bn': d['brole']}},
        'dialogue': [{'speaker': s, 'en': en, 'bn': bn} for s, en, bn in pairs],
        'expressions': [{'en': en, 'bn': bn, 'use_bn': use} for en, bn, use in expressions],
        'vocabulary': [{'en': en, 'bn': bn, 'example': example} for en, bn, example in d['vocab']],
        'pronunciation': [{'en': en, 'say_bn': say, 'tip_bn': tip} for en, say, tip in pronunciation],
        'mistakes': [{'wrong': wrong, 'right': right, 'why_bn': why} for wrong, right, why in mistakes],
        'speak': [{'en': en, 'bn': bn} for _, en, bn in pairs[:10]],
        'roleplay': roleplay, 'practice': practice
    }

for item in json.load(sys.stdin):
    module = build(item)
    filename = module['id'] + '-' + SLUGS[module['id']] + '.js'
    content = "'use strict';\n\n/** " + module['id'] + " " + module['title']['en'] + ". Format: db/english/spoken.js. */\nmodule.exports = "
    content += json.dumps(module, ensure_ascii=False, indent=2) + ";\n"
    with open(os.path.join(ROOT, filename), 'w', encoding='utf-8', newline='\n') as f:
        f.write(content)
    print(filename)
